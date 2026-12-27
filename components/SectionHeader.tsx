import { Stagger, StaggerItem } from "@/components/Stagger";

const TOTAL_SECTIONS = "04";

type SectionHeaderProps = {
  index: string;
  title: string;
  titleId: string;
  description?: string;
  className?: string;
};

export function SectionHeader({
  index,
  title,
  titleId,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <Stagger className={className}>
      <StaggerItem>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          <span className="text-paper">{index}</span>
          <span className="mx-2.5 text-line">/</span>
          {TOTAL_SECTIONS}
        </p>
      </StaggerItem>
      <StaggerItem>
        <h2
          id={titleId}
          className="mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-5xl lg:text-[3.5rem]"
        >
          {title}
        </h2>
      </StaggerItem>
      {description ? (
        <StaggerItem>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            {description}
          </p>
        </StaggerItem>
      ) : null}
    </Stagger>
  );
}
