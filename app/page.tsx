import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Factory,
  LockKeyhole,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const highlights = [
  {
    icon: BarChart3,
    title: "Datos para decidir",
    description:
      "Producción, calidad y paradas en una visión más clara de la planta.",
    color: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  },
  {
    icon: LockKeyhole,
    title: "Acceso protegido",
    description:
      "Cada persona consulta la información que corresponde a su trabajo.",
    color:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  },
  {
    icon: Sparkles,
    title: "IA con criterio",
    description:
      "Herramientas inteligentes para entender incidencias y apoyar al equipo.",
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  },
];

const machineGroups = [
  {
    name: "Tornos CNC",
    codes: "TC-01 · TC-02 · TC-03",
    color: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  },
  {
    name: "Centros de mecanizado",
    codes: "CM-01 · CM-02 · CM-03",
    color:
      "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200",
  },
  {
    name: "Rectificadora CNC",
    codes: "RE-01",
    color:
      "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  },
  {
    name: "Fresadora convencional",
    codes: "FC-01",
    color:
      "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
  },
];

const userProfiles = [
  {
    name: "Dirección",
    description: "Supervisa los indicadores y la evolución de la planta.",
    color: "border-teal-400",
  },
  {
    name: "Calidad",
    description: "Consulta inspecciones y no conformidades.",
    color: "border-sky-400",
  },
  {
    name: "Operación",
    description: "Registra el parte del turno y las incidencias.",
    color: "border-amber-400",
  },
  {
    name: "Cliente",
    description: "Consulta únicamente sus pedidos y su estado.",
    color: "border-violet-400",
  },
];

const projectData = [
  { amount: "≈ 6.300", label: "partes de producción" },
  { amount: "≈ 2.900", label: "inspecciones de calidad" },
  { amount: "≈ 2.000", label: "incidencias" },
  { amount: "≈ 570", label: "órdenes de fabricación" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-teal-300/20 blur-3xl dark:bg-teal-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-96 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-500/10"
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />

        <section className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-100/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Mecanizado de precisión · Bizkaia
            </div>
            <p className="mt-6 text-sm font-medium text-muted-foreground">
              Bienvenido a la planta de Aitor Bilbao
            </p>
            <h1 className="mt-3 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Una planta
              <span className="mt-1 block bg-gradient-to-r from-teal-700 via-teal-600 to-sky-600 bg-clip-text text-transparent dark:from-teal-300 dark:via-teal-200 dark:to-sky-300">
                más conectada.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Producción, calidad y mantenimiento en un mismo lugar. TXIRBIL
              Planta 4.0 convierte los datos del taller en información útil para
              tomar mejores decisiones.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-teal-900/15 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Entrar al panel
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                href="#plataforma"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-5 py-3 text-sm font-semibold transition hover:border-teal-500/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Conoce la plataforma
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <LockKeyhole aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              Acceso seguro para cada perfil de la planta
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rotate-3 rounded-[2rem] bg-gradient-to-br from-teal-400/30 via-sky-400/20 to-amber-300/30 blur-sm"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 p-6 text-white shadow-2xl shadow-teal-950/20 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-teal-400/15 blur-3xl"
              />
              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">
                    TXIRBIL · PLANTA 4.0
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Del taller al dato.
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Una forma más sencilla de seguir el trabajo de planta.
                  </p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-teal-200">
                  <Factory aria-hidden="true" className="h-6 w-6" />
                </div>
              </div>

              <div className="relative mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/15 text-sky-200">
                    <BarChart3 aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-sm font-semibold">Producción</p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">
                    Partes por máquina y turno
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-200">
                    <Sparkles aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-sm font-semibold">Mejora continua</p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">
                    Calidad e incidencias más visibles
                  </p>
                </div>
              </div>

              <div className="relative mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-medium text-slate-300">
                    Información conectada
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    Producción · Calidad · Equipo
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-4 flex h-12 items-end gap-1.5"
                >
                  {[34, 52, 42, 73, 56, 88, 63, 96, 70, 82, 58, 76].map(
                    (height, index) => (
                      <span
                        key={index}
                        className={`flex-1 rounded-t-sm ${
                          index > 8 ? "bg-amber-300" : "bg-teal-300"
                        } opacity-90`}
                        style={{ height: `${height}%` }}
                      />
                    ),
                  )}
                </div>
                <p className="mt-2 text-[10px] text-slate-400">
                  Ilustración de la plataforma · no representa datos en tiempo real
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="plataforma"
          className="border-t border-border/70 bg-card/55 px-5 py-14 sm:px-8 sm:py-16"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
                Una visión más clara
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                El trabajo de planta, mejor conectado.
              </h2>
              <p className="mt-3 leading-7 text-muted-foreground">
                Una plataforma diseñada alrededor de las personas, las máquinas
                y las decisiones diarias de TXIRBIL.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {highlights.map(({ icon: Icon, title, description, color }) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-950/5 sm:p-6"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </article>
              ))}
            </div>

            <details className="group mt-10 overflow-hidden rounded-3xl border border-teal-900/10 bg-gradient-to-br from-teal-50/90 to-sky-50/80 shadow-sm dark:border-white/10 dark:from-teal-950/30 dark:to-slate-950/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-6 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950">
                    <Factory aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold">
                      Más información de TXIRBIL
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      El taller, sus máquinas, sus perfiles y los datos del proyecto.
                    </span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-teal-800 dark:text-teal-200">
                  Ver ficha
                  <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 transition-transform group-open:rotate-180"
                  />
                </span>
              </summary>

              <div className="grid gap-8 border-t border-teal-900/10 bg-background/70 p-5 dark:border-white/10 sm:p-7 lg:grid-cols-2 lg:p-8">
                <div className="space-y-8">
                  <section>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
                      El taller
                    </p>
                    <h3 className="mt-2 text-xl font-bold">
                      Precisión desde 1994
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      TXIRBIL es una empresa ficticia de mecanizado por
                      subcontratación situada en Bizkaia. Fabrica piezas de
                      precisión para sectores como el eólico, ferroviario,
                      aeronáutico, hidráulico y sanitario.
                    </p>
                  </section>

                  <section>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
                      Medios productivos
                    </p>
                    <h3 className="mt-2 text-xl font-bold">
                      Ocho máquinas, distintos procesos
                    </h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {machineGroups.map(({ name, codes, color }) => (
                        <div
                          key={name}
                          className="rounded-xl border border-border/70 bg-card p-3"
                        >
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}
                          >
                            {name}
                          </span>
                          <p className="mt-2 text-xs font-medium text-muted-foreground">
                            {codes}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <div className="space-y-8">
                  <section>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
                      Una plataforma para cada perfil
                    </p>
                    <h3 className="mt-2 text-xl font-bold">
                      La información adecuada para cada persona
                    </h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {userProfiles.map(({ name, description, color }) => (
                        <div
                          key={name}
                          className={`rounded-xl border-l-4 ${color} bg-card p-3 shadow-sm`}
                        >
                          <h4 className="text-sm font-semibold">{name}</h4>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
                      Datos del proyecto
                    </p>
                    <h3 className="mt-2 text-xl font-bold">
                      Historia para encontrar mejoras
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Registros ficticios de enero de 2025 a noviembre de 2026.
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {projectData.map(({ amount, label }) => (
                        <div
                          key={label}
                          className="rounded-xl border border-border/70 bg-card p-3"
                        >
                          <p className="text-xl font-bold text-teal-700 dark:text-teal-300">
                            {amount}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {label}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-5 text-muted-foreground">
                      Estas cifras describen los archivos del proyecto; no son
                      datos en tiempo real ni resultados actuales del panel.
                    </p>
                  </section>
                </div>
              </div>
            </details>
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
