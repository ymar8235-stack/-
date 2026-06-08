import { Facebook, Instagram, Mail, MessageCircleMore } from "lucide-react";
import { BIO } from "./data";
import { Reveal } from "./Reveal";

const CTA_LINKS = [
  { icon: MessageCircleMore, label: "WhatsApp", value: "ابدأ محادثة مباشرة", href: BIO.whatsapp },
  { icon: Facebook, label: "Facebook", value: "تابع الأعمال والتحديثات", href: BIO.facebook },
  { icon: Instagram, label: "Instagram", value: "شاهد المزيد من اللقطات", href: BIO.instagram },
  { icon: Mail, label: "Email", value: BIO.email, href: `mailto:${BIO.email}` },
];

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="premium-panel overflow-hidden rounded-[34px] p-8 md:p-10">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
              <div>
                <div className="text-xs tracking-[0.3em] text-primary-glow">Final Call To Action</div>
                <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
                  جاهز لتحويل فكرتك إلى <span className="text-gradient-primary">عرض بصري لا يُنسى؟</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
                  متاح لتنفيذ الحملات الإعلانية، الهوية البصرية، المنشورات الرقمية، والاتجاه الفني
                  للمشاريع التي تريد الظهور بمستوى احترافي قوي.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {CTA_LINKS.map((link) => {
                  const Icon = link.icon;
                  const isExternal = link.href.startsWith("http");
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex h-full min-w-0 items-center gap-4 rounded-[24px] border border-border/60 bg-background/45 px-5 py-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-glow)]"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary-glow transition-colors group-hover:bg-primary/25">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs uppercase tracking-[0.18em] text-primary-glow">{link.label}</div>
                        <div className="mt-1 truncate text-sm text-muted-foreground">{link.value}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
