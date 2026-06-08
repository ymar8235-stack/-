import {
  LayoutTemplate,
  Megaphone,
  Palette,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SERVICES } from "./data";

const ICONS: Record<string, LucideIcon> = {
  palette: Palette,
  megaphone: Megaphone,
  "layout-template": LayoutTemplate,
  sparkles: Sparkles,
};

export function Services() {
  return (
    <section id="services" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs tracking-[0.3em] text-primary-glow">Services</div>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              خدمات احترافية بصياغة <span className="text-gradient-primary">بصرية عالية المستوى</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
              من بناء الهوية وحتى الحملات الترويجية، كل خدمة مصممة لتمنح المشروع حضوراً يليق
              بالبراندات الجادة والطامحة للتميّز.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] ?? Sparkles;
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <div className="premium-panel h-full rounded-[28px] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-glow)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/12 text-primary-glow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">{service.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
