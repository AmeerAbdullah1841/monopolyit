import Anthropic from "@anthropic-ai/sdk";

import { helpDeskSystemPrompt } from "@/lib/help-desk/knowledge";
import { site } from "@/lib/site";

const MODEL = "claude-haiku-5-5"; // fast and inexpensive; plenty for answering from a fixed set of facts
const MAX_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 2000;

/* Simple per-IP limit so the public endpoint can't run up the API bill.
   In-memory, so it resets per server instance; good enough for a marketing site. */
const RATE_LIMIT = { requests: 20, windowMs: 10 * 60 * 1000 };
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const isRecent = (t: number) => now - t < RATE_LIMIT.windowMs;

  // Forget visitors whose window has passed, so the map can't grow without bound.
  if (hits.size > 1000) {
    for (const [key, times] of hits) if (!times.some(isRecent)) hits.delete(key);
  }

  const recent = (hits.get(ip) ?? []).filter(isRecent);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT.requests;
}

/** Accepts only `{ messages: [{ role, content: string }] }`, ending with a user turn. */
function parseMessages(body: unknown): Anthropic.MessageParam[] | null {
  if (typeof body !== "object" || body === null || !("messages" in body)) return null;
  const { messages } = body as { messages: unknown };
  if (!Array.isArray(messages) || messages.length === 0) return null;

  const parsed: Anthropic.MessageParam[] = [];
  for (const m of messages.slice(-MAX_MESSAGES)) {
    if (
      typeof m !== "object" ||
      m === null ||
      (m.role !== "user" && m.role !== "assistant") ||
      typeof m.content !== "string" ||
      !m.content.trim()
    ) {
      return null;
    }
    parsed.push({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) });
  }

  while (parsed.length && parsed[0].role !== "user") parsed.shift(); // API requires a user turn first
  if (!parsed.length || parsed[parsed.length - 1].role !== "user") return null;
  return parsed;
}

const FALLBACK_REPLY = `Sorry, I can't answer right now. Please email ${site.email} or call ${site.phone} and our team will help.`;

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) {
    return Response.json({ error: "Invalid chat request." }, { status: 400 });
  }

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentText = false;
      try {
        const client = new Anthropic();
        const stream = client.messages.stream(
          {
            model: MODEL,
            max_tokens: 4096,
            output_config: { effort: "low" },
            system: [{ type: "text", text: helpDeskSystemPrompt, cache_control: { type: "ephemeral" } }],
            messages,
          },
          { signal: request.signal },
        );

        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sentText = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }

        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal" || !sentText) {
          controller.enqueue(encoder.encode(sentText ? `\n\n${FALLBACK_REPLY}` : FALLBACK_REPLY));
        }
      } catch (error) {
        if (request.signal.aborted) return; // visitor closed the chat
        console.error("Help desk request failed:", error instanceof Anthropic.APIError ? error.status : error);
        const message =
          error instanceof Anthropic.RateLimitError
            ? "We're getting a lot of questions right now. Please try again in a few seconds."
            : FALLBACK_REPLY;
        controller.enqueue(encoder.encode(sentText ? `\n\n${message}` : message));
      } finally {
        try {
          controller.close();
        } catch {
          // already closed because the visitor disconnected
        }
      }
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
