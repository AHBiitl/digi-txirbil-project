import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import Link from "next/link";

// PORTADA PROVISIONAL – Sprint 1: sustituidla por vuestra propia portada.
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <SiteHeader />
      <section className="flex-1 w-full max-w-5xl flex flex-col gap-6 justify-center p-5">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">
          Mecanizado de precisión desde 1994
        </p>
        <h1 className="text-4xl font-bold">TXIRBIL Planta 4.0</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Plataforma digital para controlar la producción, la calidad y el
          mantenimiento de la planta en tiempo real, con analítica de datos e
          inteligencia artificial.
        </p>
        <div className="flex gap-3">
          <Link
            href="/protected"
            className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
          >
            Entrar al panel
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          Página provisional de la plantilla de clase.
        </p>
      </section>
      <SiteFooter />
    </main>
  );
}
