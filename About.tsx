import { BIO } from "./data";
import { Reveal } from "./Reveal";

const FACTS = [
  ["العمر", `${BIO.age} سنة`],
  ["الموقع", BIO.location],
  ["الجنسية", BIO.nationality],
  ["التعليم", BIO.education],
  ["التخصص", BIO.occupation],
];

export function About() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 grid gap-12 md:grid-cols-[0.88fr_1.12fr] md:gap-16">
        <Reveal>
          <div className="text-xs tracking-[0.3em] text-primary-glow">Biography</div>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            سيرة قصيرة <span className="text-gradient-primary">تقود إلى أسلوب طويل الأثر</span>
          </h2>
          <div className="mt-8 overflow-hidden rounded-[28px] border border-border/60 bg-surface/55 backdrop-blur-xl">
            {FACTS.map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between border-b border-border/60 px-5 py-4 text-sm last:border-b-0"
              >
                <span className="text-muted-foreground">{label}</span>
                <span className="font-medium text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="premium-panel rounded-[32px] p-7 md:p-9">
            <p className="text-base leading-8 text-muted-foreground md:text-lg">{BIO.statement}</p>
            <div className="mt-10">
              <div className="text-xs tracking-[0.3em] text-primary-glow">Core Capabilities</div>
              <div className="mt-5 flex flex-wrap gap-3">
                {BIO.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border/60 bg-background/55 px-4 py-2 text-sm text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
