import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border/70 bg-background/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="text-xs leading-5 text-muted-foreground">
          <span className="font-semibold text-foreground">
            TXIRBIL Mecanizados S.L.
          </span>
          <span className="mx-2 text-teal-600 dark:text-teal-300">·</span>
          Empresa ficticia con fines educativos
        </p>
        <ThemeSwitcher />
      </div>
    </footer>
  );
}
