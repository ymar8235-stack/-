import { BIO, STATS } from "./data";
import { Reveal } from "./Reveal";

export function Intro() {
  return (
    <section id="intro" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <div className="text-center">
            <div className="text-xs tracking-[0.3em] text-primary-glow">Editorial Introduction</div>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
              من مصمم شاب إلى <span className="text-gradient-primary">واجهة بصرية لافتة</span>
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              {BIO.about} وتُظهر الأعمال المرفوعة كيف يمكن لفكرة واحدة أن تتحول إلى حملة كاملة، أو كيف
              تتسع هوية واحدة لتبني نظاماً بصرياً متماسكاً عبر عشرات التطبيقات.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.08}>
            <div className="premium-panel rounded-[32px] p-7 md:p-9">
              <div className="text-xs tracking-[0.3em] text-primary-glow">Profile Note</div>
              <blockquote className="mt-5 font-display text-3xl leading-relaxed md:text-4xl">
                “{BIO.tagline}”
              </blockquote>
              <p className="mt-6 text-base leading-8 text-muted-foreground md:text-lg">{BIO.statement}</p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="grid gap-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="premium-panel rounded-[28px] p-6 text-center">
                  <div className="font-display text-4xl text-gradient-primary md:text-5xl">{stat.value}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
