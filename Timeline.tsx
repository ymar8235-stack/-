import { TIMELINE } from "./data";
import { Reveal } from "./Reveal";

export function Timeline() {
  return (
    <section id="journey" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <div className="text-xs tracking-[0.3em] text-primary-glow mb-3 text-center">المسيرة</div>
          <h2 className="font-display text-4xl md:text-5xl text-center">
            خط زمني لرحلة <span className="text-gradient-primary">عنكبوت</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute right-4 md:right-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

          <div className="space-y-12">
            {TIMELINE.map((item, i) => {
              const isRight = i % 2 === 0;
              return (
                <Reveal key={item.year} delay={i * 0.05}>
                  <div
                    className={`relative grid md:grid-cols-2 gap-6 items-center ${
                      isRight ? "" : "md:[direction:ltr]"
                    }`}
                  >
                    <div className={`pr-12 md:pr-0 ${isRight ? "md:text-start md:pl-12" : "md:text-end md:pr-12"}`}>
                      <div className="glass rounded-2xl p-6 [direction:rtl]">
                        <div className="font-display text-3xl text-gradient-primary mb-2">
                          {item.year}
                        </div>
                        <h3 className="font-display text-xl mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                    <div className="hidden md:block" />
                    <div className="absolute right-4 md:right-1/2 top-6 -translate-x-1/2 md:translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_0_4px_oklch(0.65_0.26_8_/_0.2),0_0_20px_oklch(0.65_0.26_8_/_0.6)]" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
