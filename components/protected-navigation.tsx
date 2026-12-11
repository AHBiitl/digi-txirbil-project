"use client";

import {
  Activity,
  Bot,
  ClipboardList,
  Factory,
  Gauge,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LogoutButton } from "@/components/logout-button";
import { TxirbilBrand } from "@/components/txirbil-brand";

const sections = [
  { href: "/protected", label: "Panel de control", icon: Gauge, exact: true },
  {
    href: "/protected/ordenes",
    label: "Órdenes de fabricación",
    icon: ClipboardList,
  },
  { href: "/protected/planta", label: "Partes e incidencias", icon: Factory },
  { href: "/protected/calidad", label: "Calidad", icon: ShieldCheck },
  { href: "/protected/asistente", label: "Asistente IA", icon: Bot },
];

export function ProtectedNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = (
    <nav aria-label="Navegación de planta" className="grid gap-1">
      {sections.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setIsOpen(false)}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-12 items-center gap-3 border-l-2 px-3 text-sm font-medium transition-colors ${
              active
                ? "border-[#E85D04] bg-[#E85D04]/10 text-foreground"
                : "border-transparent text-muted-foreground hover:border-border hover:bg-muted"
            }`}
          >
            <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>{label}</span>
            {active && <span className="ml-auto h-1.5 w-1.5 bg-[#E85D04]" />}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <div className="sticky top-0 z-40 flex min-h-16 items-center justify-between border-b border-border bg-background px-4 lg:hidden">
        <TxirbilBrand compact />
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-border text-foreground"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="mobile-plant-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-plant-navigation"
          className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background p-4 shadow-lg lg:hidden"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted-foreground">
            <Activity aria-hidden="true" className="h-3.5 w-3.5 text-[#E85D04]" />
            Navegación de planta
          </div>
          {links}
          <div className="mt-4 border-t border-border pt-4">
            <LogoutButton className="w-full justify-start" />
          </div>
        </div>
      )}

      <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
        <div className="border-b border-border px-5 py-5">
          <TxirbilBrand />
        </div>
        <div className="px-4 py-5">
          <p className="mb-3 px-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
            Sistema de planta
          </p>
          {links}
        </div>
        <div className="mt-auto border-t border-border p-4">
          <div className="mb-3 flex items-center gap-2 px-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
            <span className="h-2 w-2 bg-[#E85D04]" />
            TXIRBIL · Planta 4.0
          </div>
          <LogoutButton className="w-full justify-start" />
        </div>
      </aside>
    </>
  );
}
