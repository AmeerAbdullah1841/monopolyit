"use client";

import { Check, LoaderCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useActionState } from "react";

import { subscribe } from "@/app/actions/forms";
import { buttonStyles } from "@/components/ui/button";
import { initialFormState, type FormState } from "@/lib/validation";
import { cn } from "@/lib/utils";

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initialFormState as FormState<"email">);
  const error = state.errors?.email;

  return (
    <div>
      <p className="eyebrow !text-white">Stay updated</p>
      <AnimatePresence mode="wait" initial={false}>
        {state.status === "success" ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 inline-flex items-center gap-2 rounded-md border border-brand-400/40 bg-brand-400/10 px-4 py-3 text-sm text-brand-200"
            role="status"
          >
            <Check className="size-4" /> {state.message}
          </motion.p>
        ) : (
          <motion.form key="form" action={action} exit={{ opacity: 0, y: -8 }} className="mt-5" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Work email
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Work email"
                defaultValue={state.values?.email}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "newsletter-error" : undefined}
                className={cn(
                  "w-full rounded-full border bg-white/5 px-5 py-3 text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-brand-400 focus:bg-white/10 sm:max-w-xs",
                  error ? "border-red-400" : "border-white/15",
                )}
              />
              <button type="submit" disabled={pending} className={buttonStyles({ variant: "light", className: "hover:translate-y-0" })}>
                {pending ? <LoaderCircle className="size-4 animate-spin" aria-label="Subscribing" /> : "Subscribe"}
              </button>
            </div>
            {error && (
              <p id="newsletter-error" role="alert" className="mt-2 text-xs text-red-300">
                {error}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
