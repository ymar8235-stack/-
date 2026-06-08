import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Expand, Sparkles, X } from "lucide-react";
import {
  CATEGORY_SECTIONS,
  FEATURED_PROJECTS,
  type PortfolioProject,
} from "./data";
import { Reveal } from "./Reveal";

function ProjectCard({
  project,
  onOpen,
  featured = false,
}: {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject) => void;
  featured?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group premium-panel block w-full overflow-hidden rounded-[28px] text-start transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-glow)]"
    >
      <div className="relative overflow-hidden rounded-[24px] border border-border/60 bg-surface-elevated/40 p-2">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className="h-auto w-full rounded-[18px] object-contain transition-transform duration-700 group-hover:scale-[1.025]"
        />
        <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-background/50 px-4 py-3 opacity-0 backdrop-blur-xl transition duration-500 group-hover:opacity-100">
          <div>
            <div className="text-[10px] uppercase tracking-[0.28em] text-primary-glow">
              Tap to zoom
            </div>
            <div className="mt-1 text-sm text-foreground">{project.client}</div>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary-glow">
            <Expand className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div className="px-1 pb-1 pt-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
          <span className="rounded-full border border-border/60 bg-background/50 px-3 py-1">
            {project.category}
          </span>
          <span>{project.year}</span>
        </div>
        <div className={`mt-3 font-display ${featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}>
          {project.title}
        </div>
        <p className="mt-2 text-sm leading-7 text-muted-foreground md:text-base">{project.subtitle}</p>
      </div>
    </button>
  );
}

export function Gallery() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const nonEmptyCategories = useMemo(() => CATEGORY_SECTIONS.filter((category) => category.projects.length > 0), []);

  return (
    <section id="portfolio" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,oklch(0.2_0.08_350_/_0.22),transparent_42%)]" />
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/70 px-4 py-2 text-xs tracking-[0.28em] text-primary-glow">
                <Sparkles className="h-3.5 w-3.5" />
                PORTFOLIO SHOWCASE
              </div>
              <h2 className="mt-6 font-display text-4xl leading-tight md:text-6xl">
                أعمال مختارة بتقديم <span className="text-gradient-primary">سينمائي فاخر</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                معرض احترافي يعرض كل الأعمال المرفوعة بجودتها الأصلية، مع توزيع بصري أقرب إلى منصات
                Behance وAwwwards، وتركيز واضح على الفكرة، التنفيذ، وقيمة العرض.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 self-start text-sm text-muted-foreground sm:grid-cols-3">
              {nonEmptyCategories.map((category) => (
                <a
                  key={category.key}
                  href={`#${category.key.replace(/[^a-zA-Z]+/g, "-").toLowerCase()}`}
                  className="rounded-2xl border border-border/60 bg-surface/60 px-4 py-3 transition-all hover:border-primary/40 hover:text-foreground"
                >
                  <div className="text-xs uppercase tracking-[0.22em] text-primary-glow">
                    {category.projects.length} work
                  </div>
                  <div className="mt-1 line-clamp-2">{category.title}</div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-16">
          <Reveal>
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs tracking-[0.3em] text-primary-glow">Featured Projects</div>
                <h3 className="mt-3 font-display text-3xl md:text-4xl">أفضل الأعمال المميزة</h3>
              </div>
              <div className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
                <span>انقر على أي عمل للتكبير</span>
                <ArrowUpRight className="h-4 w-4 text-primary-glow" />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-12">
            {FEATURED_PROJECTS.map((project, index) => {
              const spanClass =
                index === 0
                  ? "xl:col-span-7"
                  : index === 1
                    ? "xl:col-span-5"
                    : "xl:col-span-4";

              return (
                <Reveal key={project.id} delay={index * 0.05} className={spanClass}>
                  <ProjectCard project={project} onOpen={setSelectedProject} featured />
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-24 space-y-16">
          {CATEGORY_SECTIONS.map((category, categoryIndex) => {
            const sectionId = category.key.replace(/[^a-zA-Z]+/g, "-").toLowerCase();
            return (
              <div id={sectionId} key={category.key} className="scroll-mt-28">
                <Reveal delay={categoryIndex * 0.04}>
                  <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                      <div className="text-xs tracking-[0.3em] text-primary-glow">Category</div>
                      <h3 className="mt-3 font-display text-3xl md:text-4xl">{category.title}</h3>
                    </div>
                    <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
                      {category.description}
                    </p>
                  </div>
                </Reveal>

                {category.projects.length > 0 ? (
                  <div className="columns-1 gap-5 md:columns-2 xl:columns-3">
                    {category.projects.map((project, index) => (
                      <Reveal key={project.id} delay={index * 0.04} className="mb-5 break-inside-avoid">
                        <ProjectCard project={project} onOpen={setSelectedProject} />
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <Reveal>
                    <div className="premium-panel rounded-[28px] px-6 py-10 text-center text-muted-foreground">
                      هذا التصنيف جاهز لاستقبال أعمال جديدة فور إضافتها.
                    </div>
                  </Reveal>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-background/88 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <div className="flex min-h-screen items-center justify-center p-4 md:p-8">
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                onClick={(event) => event.stopPropagation()}
                className="premium-panel relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[32px] p-4 md:p-6"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute left-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/70 text-foreground transition hover:border-primary/40 hover:text-primary-glow"
                  aria-label="إغلاق المعاينة"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
                  <div className="overflow-auto rounded-[24px] border border-border/60 bg-surface/60 p-3">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.alt}
                      className="mx-auto h-auto max-h-[78vh] w-auto max-w-full rounded-[20px] object-contain"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-5 p-2">
                    <div>
                      <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">
                        {selectedProject.category}
                      </div>
                      <h3 className="mt-3 font-display text-3xl leading-tight">
                        {selectedProject.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div className="space-y-4 text-sm text-muted-foreground">
                      <div className="rounded-2xl border border-border/60 bg-surface/40 p-4">
                        <div className="text-[10px] uppercase tracking-[0.26em] text-primary-glow">Client</div>
                        <div className="mt-2 text-foreground">{selectedProject.client}</div>
                      </div>
                      <div className="rounded-2xl border border-border/60 bg-surface/40 p-4">
                        <div className="text-[10px] uppercase tracking-[0.26em] text-primary-glow">Year</div>
                        <div className="mt-2 text-foreground">{selectedProject.year}</div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag) => (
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
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
