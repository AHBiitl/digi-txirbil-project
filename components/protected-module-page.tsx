import { Info } from "lucide-react";

type ProtectedModulePageProps = {
  title: string;
  code: string;
  description: string;
};

export function ProtectedModulePage({
  title,
  code,
  description,
}: ProtectedModulePageProps) {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E85D04]">
          TXIRBIL / MÓDULO {code}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>

      <div className="mt-8 border border-dashed border-border bg-card p-6 sm:p-10">
        <div className="mx-auto flex max-w-lg flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center border border-[#E85D04]/40 bg-[#E85D04]/10 text-[#E85D04]">
            <Info aria-hidden="true" className="h-5 w-5" />
          </span>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Estado del módulo
          </p>
          <h2 className="mt-2 text-xl font-semibold">
            Módulo en desarrollo
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Sin registros activos
          </p>
        </div>
      </div>
    </section>
  );
}
