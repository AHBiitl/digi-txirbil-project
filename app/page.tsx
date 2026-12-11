import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Box,
  Cog,
  Crosshair,
  Gauge,
  Hexagon,
  MoveRight,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const sectors = [
  { code: "01", name: "Aeronáutica", note: "Tolerancias exigentes" },
  { code: "02", name: "Automoción", note: "Series y repetibilidad" },
  { code: "03", name: "Energía / eólica", note: "Componentes industriales" },
  { code: "04", name: "Máquina-herramienta", note: "Piezas bajo plano" },
  { code: "05", name: "Ferroviario", note: "Fabricación por encargo" },
  { code: "06", name: "Hidráulico y sanitario", note: "Mecanizado de precisión" },
];

const machines = [
  {
    code: "TC-01",
    name: "Torno CNC · 2 ejes",
    specification: "2012 / 2 turnos",
  },
  {
    code: "TC-02",
    name: "Torno CNC · herramienta motorizada",
    specification: "2019 / 3 turnos",
  },
  {
    code: "TC-03",
    name: "Torno CNC · cabezal móvil",
    specification: "2021 / 3 turnos",
  },
  {
    code: "CM-01",
    name: "Centro de mecanizado vertical · 3 ejes",
    specification: "2015 / 2 turnos",
  },
  {
    code: "CM-02",
    name: "Centro de mecanizado vertical · 3 ejes",
    specification: "2020 / 3 turnos",
  },
  {
    code: "CM-03",
    name: "Centro de mecanizado · 5 ejes",
    specification: "2009 / 3 turnos",
  },
  {
    code: "RE-01",
    name: "Rectificadora cilíndrica CNC",
    specification: "2014 / 2 turnos",
  },
  {
    code: "FC-01",
    name: "Fresadora convencional",
    specification: "1998 / 1 turno",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <SiteHeader />

      <section className="relative border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,transparent_49.9%,hsl(var(--foreground)/0.07)_50%,transparent_50.1%)]"
        />
        <div className="relative mx-auto grid min-h-[620px] max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-px w-8 bg-teal-700 dark:bg-teal-400" />
              Mecanizado de precisión · Bizkaia · Desde 1994
            </p>
            <h1 className="mt-7 max-w-3xl text-5xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Precisión que
              <span className="block bg-gradient-to-r from-teal-700 to-sky-600 bg-clip-text text-transparent dark:from-teal-300 dark:to-sky-300">
                mueve industria.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Piezas mecanizadas bajo plano. Una planta conectada para seguir
              producción, calidad e incidencias con trazabilidad de principio a
              fin.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/login"
                className="group inline-flex min-h-14 items-center justify-between gap-8 border border-teal-700 bg-teal-700 px-5 font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <span>Acceso a planta</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <a
                href="#capacidades"
                className="inline-flex min-h-14 items-center justify-between gap-8 border border-border bg-card px-5 font-semibold transition-colors hover:border-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Capacidades
                <ArrowDownRight aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="h-4 w-4 text-teal-700 dark:text-teal-300" />
                Trazabilidad
              </span>
              <span className="inline-flex items-center gap-2">
                <Crosshair aria-hidden="true" className="h-4 w-4 text-teal-700 dark:text-teal-300" />
                Control dimensional
              </span>
              <span className="inline-flex items-center gap-2">
                <Gauge aria-hidden="true" className="h-4 w-4 text-teal-700 dark:text-teal-300" />
                Seguimiento productivo
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 border border-dashed border-border" />
            <div className="relative border border-border bg-card p-5 sm:p-7">
              <div className="flex items-start justify-between border-b border-border pb-5">
                <div>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
                    Ficha de proceso / 001
                  </p>
                  <h2 className="mt-2 text-xl font-bold tracking-tight">
                    TXIRBIL Mecanizados
                  </h2>
                </div>
                <Hexagon
                  aria-hidden="true"
                  className="h-7 w-7 text-teal-700 dark:text-teal-300"
                  strokeWidth={1.5}
                />
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-border border-b border-border">
                <div className="p-4">
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground">
                    Experiencia
                  </p>
                  <p className="mt-2 text-2xl font-bold">1994</p>
                  <p className="mt-1 text-xs text-muted-foreground">Fundación</p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground">
                    Parque
                  </p>
                  <p className="mt-2 text-2xl font-bold">08</p>
                  <p className="mt-1 text-xs text-muted-foreground">Máquinas</p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground">
                    Calidad
                  </p>
                  <p className="mt-2 text-2xl font-bold">ISO 9001</p>
                  <p className="mt-1 text-xs text-muted-foreground">Certificación</p>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground">
                    Equipo
                  </p>
                  <p className="mt-2 text-2xl font-bold">34</p>
                  <p className="mt-1 text-xs text-muted-foreground">Personas</p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
                <span>Margen izquierda · Bizkaia</span>
                <span className="flex items-center gap-2 text-foreground">
                  <span className="h-2 w-2 bg-teal-700 dark:bg-teal-400" />
                  Planta 4.0
                </span>
              </div>
              <div className="mt-6 flex h-16 items-end gap-1 border-b border-border pb-1">
                {[24, 38, 31, 55, 47, 70, 50, 84, 66, 94, 72, 81, 57, 78].map(
                  (height, index) => (
                    <span
                      key={index}
                      className={`flex-1 ${index === 9 ? "bg-teal-700 dark:bg-teal-400" : "bg-foreground/20"}`}
                      style={{ height: `${height}%` }}
                    />
                  ),
                )}
              </div>
              <p className="mt-2 font-mono text-[0.58rem] text-muted-foreground">
                GRÁFICO ILUSTRATIVO · SIN DATOS EN TIEMPO REAL
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="empresa" className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[0.7fr_1.3fr] md:py-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              01 / Quiénes somos
            </p>
            <h2 className="mt-4 max-w-sm text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Oficio industrial. Control en cada operación.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-muted-foreground">
            <p>
              TXIRBIL Mecanizados S.L. es un taller familiar de mecanizado de
              precisión por subcontratación. Desde Bizkaia fabricamos piezas a
              plano para clientes industriales, combinando experiencia de
              taller con procesos de calidad y mejora continua.
            </p>
            <p>
              La plataforma Planta 4.0 organiza los partes de producción, las
              incidencias y la información de calidad para que el equipo pueda
              seguir cada orden y tomar decisiones con datos fiables, sin
              perder de vista la trazabilidad ni la protección de la
              información.
            </p>
            <Link
              href="/txirbil"
              className="inline-flex min-h-11 items-center gap-3 font-semibold text-foreground underline decoration-teal-700 decoration-2 underline-offset-4 hover:text-teal-700 dark:decoration-teal-300 dark:hover:text-teal-300"
            >
              Más sobre TXIRBIL
              <MoveRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="sectores" className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
                02 / Sectores
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Fabricación para industria exigente.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Piezas bajo plano para sectores con requisitos de calidad,
              repetibilidad y seguimiento de proceso.
            </p>
          </div>
          <div className="mt-8 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map(({ code, name, note }) => (
              <article
                key={code}
                className="min-h-36 border-b border-r border-border p-5 transition-colors hover:bg-background sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-xs text-teal-700 dark:text-teal-300">{code}</p>
                  <Box aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{name}</h3>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-wide text-muted-foreground">
                  {note}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            El dosier de empresa identifica expresamente los sectores
            aeronáutico, eólico, ferroviario, hidráulico y sanitario.
          </p>
        </div>
      </section>

      <section id="capacidades" className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
                03 / Medios productivos
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Parque de máquinas.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Equipos y datos tomados del dosier de TXIRBIL. Las cotas de
              recorrido y las tolerancias específicas no están documentadas
              aquí.
            </p>
          </div>
          <div className="mt-8 overflow-x-auto border border-border">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead className="bg-card">
                <tr className="border-b border-border font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
                  <th scope="col" className="px-4 py-4 font-medium sm:px-6">Código</th>
                  <th scope="col" className="px-4 py-4 font-medium sm:px-6">Equipo</th>
                  <th scope="col" className="px-4 py-4 font-medium sm:px-6">Especificación</th>
                </tr>
              </thead>
              <tbody>
                {machines.map(({ code, name, specification }) => (
                  <tr
                    key={code}
                    className="border-b border-border last:border-b-0 hover:bg-card"
                  >
                    <td className="whitespace-nowrap px-4 py-4 font-mono text-xs font-semibold text-teal-700 dark:text-teal-300 sm:px-6">
                      {code}
                    </td>
                    <td className="px-4 py-4 text-sm font-medium sm:px-6">{name}</td>
                    <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-muted-foreground sm:px-6">
                      {specification}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-start gap-3 border-l-2 border-teal-700 bg-card px-4 py-3 text-xs leading-5 text-muted-foreground dark:border-teal-400">
            <BadgeCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" />
            El centro de mecanizado CM-03 es de 5 ejes. El dosier no especifica
            una CMM ni recorridos o tolerancias por máquina; no se muestran como
            datos confirmados.
          </div>
        </div>
      </section>

      <section className="bg-[#181A1F] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:py-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-300">
              TXIRBIL Planta 4.0
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              La planta, mejor conectada.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
              Acceso para el equipo de producción, calidad y dirección.
            </p>
          </div>
          <Link
            href="/auth/login"
            className="inline-flex min-h-14 w-full items-center justify-between gap-8 border border-teal-600 bg-teal-700 px-5 font-semibold text-white transition-colors hover:bg-teal-800 sm:w-auto dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            Entrar a la planta
            <Cog aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
