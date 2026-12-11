import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import { Factory } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export function SiteHeader() {
  return (
    <nav className="flex h-[4.5rem] w-full justify-center border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="flex w-full max-w-6xl items-center justify-between px-5 sm:px-8">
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
        {!hasEnvVars ? (
          <EnvVarWarning />
        ) : (
          <Suspense>
            <AuthButton />
          </Suspense>
        )}
      </div>
    </nav>
  );
}
