import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { BIO, FEATURED_PROJECTS, PORTRAIT_URL } from "./data";

export function Hero() {
  const leadProject = FEATURED_PROJECTS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-18 md:pt-32 md:pb-24"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:32px_32px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 xl:grid-cols-[1.05fr_0.95fr] xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center xl:text-start"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/70 px-4 py-2 text-xs tracking-[0.28em] text-primary-glow">
              <Sparkles className="h-3.5 w-3.5" />
              AWARD-WINNING DESIGN PORTFOLIO
            </div>

            <h1 className="mt-7 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
              <span className="block text-gradient">{BIO.name}</span>
            </h1>

            <div className="mt-5 text-xl font-medium text-primary-glow md:text-2xl">{BIO.title}</div>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg xl:mx-0">
              بورتفوليو شخصي بتقديم تحريري فاخر يركز على الحملات الإعلانية، الهوية البصرية، والملصقات
              ذات التأثير العالي — مع أسلوب أسود ونيون بينك يليق بعرض أعمال مصمم محترف.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 xl:justify-start">
              <span className="glass rounded-full px-4 py-2 text-sm">{BIO.age} سنة</span>
              <span className="glass inline-flex rounded-full px-4 py-2 text-sm">
                <MapPin className="ms-0 me-2 h-4 w-4" />
                {BIO.location}، {BIO.nationality}
              </span>
              <span className="glass rounded-full px-4 py-2 text-sm">{BIO.education}</span>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3 xl:justify-start">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition hover:opacity-90"
              >
                استعرض الأعمال
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/60 px-6 py-3 text-sm text-foreground transition hover:border-primary/40 hover:bg-surface-elevated/70"
              >
                الخدمات الاحترافية
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="grid gap-4 md:grid-cols-[0.72fr_1fr]"
          >
            <div className="premium-panel flex flex-col justify-between rounded-[32px] p-4">
              <div className="relative overflow-hidden rounded-[24px] border border-border/60 bg-surface-elevated/40 p-2">
                <img
                  src={PORTRAIT_URL}
                  alt={`${BIO.name} - ${BIO.title}`}
                  className="aspect-[3/4] w-full rounded-[18px] object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border/60 bg-background/50 px-4 py-3 backdrop-blur-xl">
                  <div className="text-xs text-muted-foreground">الاسم الشهير</div>
                  <div className="mt-1 font-display text-xl">عنكبوت · Spider</div>
                </div>
              </div>

              <div className="mt-4 rounded-[24px] border border-border/60 bg-surface/50 p-4 text-sm text-muted-foreground">
                <div className="text-[10px] tracking-[0.28em] text-primary-glow">SIGNATURE</div>
                <p className="mt-2 leading-7">
                  تقديم بصري حاد، تكوينات درامية، ولمسة إعلانية تجعل كل مشروع يبدو جاهزاً للنشر.
                </p>
              </div>
            </div>

            <div className="premium-panel rounded-[32px] p-4">
              <div className="flex items-center justify-between gap-3 px-2 pb-4">
                <div>
                  <div className="text-xs tracking-[0.28em] text-primary-glow">Lead Project</div>
                  <div className="mt-2 font-display text-2xl">{leadProject.title}</div>
                </div>
                <a
                  href="#portfolio"
                  className="hidden h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/60 text-primary-glow transition hover:border-primary/40 md:flex"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="overflow-hidden rounded-[24px] border border-border/60 bg-surface-elevated/40 p-2">
                <img
                  src={leadProject.image}
                  alt={leadProject.alt}
                  className="h-auto w-full rounded-[18px] object-contain"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 rounded-[24px] border border-border/60 bg-surface/50 p-5">
                <p className="text-sm leading-7 text-muted-foreground">{leadProject.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {leadProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/60 bg-background/60 px-3 py-1.5 text-xs text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
