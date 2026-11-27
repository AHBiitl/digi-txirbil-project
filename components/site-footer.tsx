import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="w-full flex items-center justify-center border-t mx-auto text-center text-xs gap-8 py-10">
      <p>TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos</p>
      <ThemeSwitcher />
    </footer>
  );
}
