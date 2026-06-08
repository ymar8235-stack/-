import { Quote } from "lucide-react";
import { Reveal } from "./Reveal";
import { TESTIMONIALS } from "./data";

export function Testimonials() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs tracking-[0.3em] text-primary-glow">Testimonials</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">انطباعات تعكس مستوى التنفيذ</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
              شهادات تصف أسلوب العمل، دقة العرض، والقدرة على تحويل الفكرة إلى حضور بصري قوي.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.06}>
              <div className="premium-panel h-full rounded-[28px] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-glow)]">
                <Quote className="h-8 w-8 text-primary-glow" strokeWidth={1.4} />
                <p className="mt-6 text-base leading-8 text-foreground md:text-lg">“{testimonial.quote}”</p>
                <div className="mt-8 border-t border-border/60 pt-5">
                  <div className="font-display text-xl">{testimonial.name}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
