import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import { Factory } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 flex w-full justify-center border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="flex min-h-[4.5rem] w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-teal-900/15 transition-transform group-hover:-rotate-3">
            <Factory aria-hidden="true" className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-wide">TXIRBIL</span>
            <span className="mt-0.5 text-xs text-muted-foreground">
              Planta 4.0
            </span>
          </span>
        </Link>
        <nav
          aria-label="Navegación principal"
          className="order-3 flex w-full items-center justify-center gap-1 rounded-xl border border-border/70 bg-card/70 p-1 sm:order-none sm:w-auto sm:border-0 sm:bg-transparent sm:p-0"
        >
          <Link
            href="/"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
          >
            Inicio
          </Link>
          <Link
            href="/txirbil"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
          >
            TXIRBIL
          </Link>
        </nav>
        {!hasEnvVars ? (
          <div className="ml-auto">
            <EnvVarWarning />
          </div>
        ) : (
          <div className="ml-auto">
            <Suspense>
              <AuthButton />
            </Suspense>
          </div>
        )}
      </div>
    </header>
  );
}
