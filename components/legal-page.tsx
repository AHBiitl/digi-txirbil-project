import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function LegalPage({ title }: { title: string }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E85D04]">
          TXIRBIL / Información legal
        </p>
        <h1 className="mt-4 border-b border-border pb-5 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <div className="mt-8 min-h-48 border border-dashed border-border bg-card p-5 text-sm leading-6 text-muted-foreground sm:p-8">
          <p>Contenido pendiente de revisión y cumplimentación.</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
