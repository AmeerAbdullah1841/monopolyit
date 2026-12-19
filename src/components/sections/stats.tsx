import { Counter } from "@/components/ui/counter";
import { IconBadge } from "@/components/ui/icon-badge";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section aria-label="Results in numbers" className="relative border-b border-line bg-white py-16 md:py-20">
      <Stagger className="container-page relative grid grid-cols-2 gap-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <StaggerItem key={stat.label} className="border-l-2 border-brand-400 pl-5">
            <IconBadge icon={stat.icon} shape="circle" className="size-10" />
            <Counter
              value={stat.value}
              suffix={stat.suffix}
              className="mt-5 block text-4xl font-bold tracking-[-0.03em] text-fg md:text-5xl"
            />
            <p className="mt-2 text-sm text-muted md:text-base">{stat.label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
