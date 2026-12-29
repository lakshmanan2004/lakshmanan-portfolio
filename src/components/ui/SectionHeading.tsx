import { Reveal } from "./Reveal";
import { Txt } from "./Txt";

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ id, eyebrow, title, description }: Props) {
  return (
    <header className="mb-12 max-w-2xl md:mb-16">
      <Reveal>
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 id={id} className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-[56px] md:leading-[1.05]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            <Txt>{description}</Txt>
          </p>
        </Reveal>
      )}
    </header>
  );
}
