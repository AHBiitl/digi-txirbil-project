import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";

const legalLinks = [
  { href: "/legal/aviso-legal", label: "Aviso legal" },
  { href: "/legal/privacidad", label: "Privacidad" },
  { href: "/legal/cookies", label: "Cookies" },
];

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border/70 bg-background/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.68rem] leading-5 text-muted-foreground">
            © {new Date().getFullYear()} TXIRBIL Mecanizados S.L. · Proyecto educativo
          </p>
          <nav aria-label="Información legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="min-h-11 py-3 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex justify-end border-t border-border pt-4">
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
