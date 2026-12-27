import { SectionHeader } from "@/components/SectionHeader";
import { Stagger, StaggerItem } from "@/components/Stagger";
import type { Dictionary } from "@/i18n";

export function Stack({ dict }: { dict: Dictionary["stack"] }) {
  let running = 0;

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="border-t border-line py-24 md:py-32 lg:py-40"
    >
      <div className="shell">
        <SectionHeader
          index={dict.index}
          title={dict.title}
          titleId="stack-title"
          description={dict.description}
        />

        <Stagger delay={0.05} className="mt-14 space-y-10 md:mt-20 md:space-y-12">
          {dict.categories.map((category) => {
            const start = running;
            const total = category.items.length;
            running += total;

            return (
              <StaggerItem
                key={category.title}
                className="grid gap-4 md:grid-cols-12 md:gap-8"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:col-span-3">
                  {category.title}
                </h3>
                <ul className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 md:col-span-9">
                  {category.items.map((item, i) => {
                    const isLast = i === total - 1;
                    // Keep the grid complete when the last row has empty cells.
                    const span = isLast
                      ? [
                          total % 2 === 1 ? "col-span-2" : "",
                          total % 3 === 1
                            ? "sm:col-span-3"
                            : total % 3 === 2
                              ? "sm:col-span-2"
                              : "",
                        ]
                          .filter(Boolean)
                          .join(" ")
                      : "";

                    return (
                      <li key={item} className={`bg-ink ${span}`}>
                        <div className="group flex h-full items-baseline justify-between gap-4 px-5 py-7 transition-colors duration-300 hover:bg-elevated md:px-7 md:py-10">
                          <span className="text-xl font-medium tracking-[-0.02em] text-paper/85 transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-paper md:text-2xl">
                            {item}
                          </span>
                          <span className="font-mono text-[11px] tracking-[0.18em] text-muted transition-colors duration-300 group-hover:text-paper">
                            {String(start + i + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
