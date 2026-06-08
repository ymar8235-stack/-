import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { COUNTERS } from "./data";
import { Reveal } from "./Reveal";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!inView) {
      setDisplayValue(value);
      return;
    }

    setDisplayValue(0);
    let frame = 0;
    const duration = 1200;
    let startTime: number | null = null;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <div ref={ref} className="font-display text-4xl text-gradient-primary md:text-5xl">
      {displayValue}
      {suffix}
    </div>
  );
}


export function PortfolioStats() {
  return (
    <section className="relative -mt-6 pb-10 md:-mt-10 md:pb-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-4 md:grid-cols-3">
          {COUNTERS.map((counter, index) => (
            <Reveal key={counter.label} delay={index * 0.06}>
              <div className="premium-panel rounded-[28px] p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-glow)]">
                <AnimatedCounter value={counter.value} suffix={counter.suffix} />
                <div className="mt-3 text-lg font-medium text-foreground">{counter.label}</div>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{counter.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
