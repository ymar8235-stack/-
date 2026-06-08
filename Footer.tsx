import { BIO } from "./data";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>
          © {new Date().getFullYear()} {BIO.name} · جميع الحقوق محفوظة
        </div>
        <div className="font-display text-xs tracking-[0.3em]">A. AMMAR · SPIDER</div>
      </div>
    </footer>
  );
}
