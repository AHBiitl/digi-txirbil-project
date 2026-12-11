import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";
import { TxirbilBrand } from "@/components/txirbil-brand";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 flex w-full justify-center border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="flex min-h-[4.5rem] w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8">
        <TxirbilBrand accent="teal" />
        <nav
          aria-label="Navegación principal"
          className="order-3 flex w-full items-center justify-center gap-1 border border-border bg-card p-1 sm:order-none sm:w-auto sm:border-0 sm:bg-transparent sm:p-0"
        >
          <Link
            href="/"
            className="min-h-11 px-4 py-3 text-sm font-semibold text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
          >
            Inicio
          </Link>
          <Link
            href="/txirbil"
            className="min-h-11 px-4 py-3 text-sm font-semibold text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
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
