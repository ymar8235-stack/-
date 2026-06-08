import { useEffect, useState } from "react";

const LINKS = [
  { href: "#portfolio", label: "الأعمال" },
  { href: "#services", label: "الخدمات" },
  { href: "#journey", label: "المسيرة" },
  { href: "#contact", label: "تواصل" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-all ${
          scrolled ? "glass mx-4 rounded-full px-5 py-2 md:mx-auto" : ""
        }`}
      >
        <a href="#top" className="font-display text-lg tracking-wide text-foreground">
          <span className="text-gradient-primary">A.</span> عمار
        </a>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="story-link hover:text-foreground transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-primary px-4 py-2 text-xs text-primary-foreground transition hover:opacity-90 md:text-sm"
        >
          اطلب مشروعك
        </a>
      </div>
    </header>
  );
}
