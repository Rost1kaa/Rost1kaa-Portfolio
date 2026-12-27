import { Reveal } from "@/components/Reveal";
import { Stagger, StaggerItem } from "@/components/Stagger";
import type { Dictionary } from "@/i18n";

export function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-line py-24 md:py-32 lg:py-40"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Stagger className="lg:col-span-4">
            <StaggerItem>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                <span className="text-paper">{dict.index}</span>
                <span className="mx-2.5 text-line">/</span>04
              </p>
            </StaggerItem>
            <StaggerItem>
              <h2
                id="about-title"
                className="mt-5 max-w-[10ch] text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-5xl lg:text-[3.5rem]"
              >
                {dict.title}
              </h2>
            </StaggerItem>
          </Stagger>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="text-pretty text-2xl leading-[1.35] tracking-[-0.015em] text-paper md:text-[2rem] lg:text-[2.125rem] lg:leading-[1.3]">
                {dict.body}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-12 border-t border-line pt-8 md:mt-16">
              <dl className="grid gap-8 sm:grid-cols-2">
                {dict.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-2.5 text-base text-paper md:text-lg">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <dl className="mt-20 border-t border-line md:mt-28">
          {/* Education */}
          <Reveal className="grid gap-6 border-b border-line py-9 md:grid-cols-12 md:gap-8 md:py-11">
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:col-span-3">
              {dict.education.label}
            </dt>
            <dd className="md:col-span-8 md:col-start-5">
              <ol className="border-t border-line">
                {dict.education.items.map((item) => {
                  const current = item.status === "current";
                  return (
                    <li
                      key={item.title}
                      className="border-b border-line py-6 first:pt-5 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="inline-flex items-center gap-2 border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                          <span
                            aria-hidden="true"
                            className={`size-1.5 rounded-full ${
                              current ? "status-dot bg-paper" : "bg-muted"
                            }`}
                          />
                          <span className={current ? "text-paper" : undefined}>
                            {current
                              ? dict.education.current
                              : dict.education.completed}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                          {item.institution}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-paper md:text-2xl">
                        {item.title}
                      </h3>

                      {item.note ? (
                        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
                          {item.note}
                        </p>
                      ) : null}

                      {item.tech?.length ? (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {item.tech.map((tech) => (
                            <li
                              key={tech}
                              className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </dd>
          </Reveal>
        </dl>
      </div>
    </section>
  );
}
