import { Award } from "lucide-react";
import { Reveal } from "./Reveal";

export function Achievement() {
  return (
    <section className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-60" style={{ background: "var(--gradient-hero)" }} />
      <div className="mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <Award className="w-12 h-12 mx-auto text-primary-glow" strokeWidth={1.5} />
          <div className="mt-6 text-xs tracking-[0.3em] text-primary-glow">إنجاز</div>
          <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight">
            جائزة <span className="text-gradient-primary">أفضل المصممين العرب</span>
            <br /> لعام 2024.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-loose">
            تتويج لمسيرة بدأت بحلم بسيط، وتحوّلت إلى بصمة تُلهم جيلاً جديداً من المصممين
            العرب الشباب.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
