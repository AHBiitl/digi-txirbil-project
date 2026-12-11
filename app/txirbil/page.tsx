import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Factory,
  LockKeyhole,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const companyFacts = [
  { value: "1994", label: "Año de fundación" },
  { value: "34", label: "Personas en plantilla" },
  { value: "8", label: "Máquinas productivas" },
  { value: "10", label: "Clientes recurrentes · 3 internacionales" },
];

const machines = [
  { code: "TC-01", name: "Torno CNC de 2 ejes", year: "2012", shifts: "2 turnos" },
  {
    code: "TC-02",
    name: "Torno CNC con herramienta motorizada",
    year: "2019",
    shifts: "3 turnos",
  },
  {
    code: "TC-03",
    name: "Torno CNC de cabezal móvil",
    year: "2021",
    shifts: "3 turnos",
  },
  {
    code: "CM-01",
    name: "Centro de mecanizado vertical, 3 ejes",
    year: "2015",
    shifts: "2 turnos",
  },
  {
    code: "CM-02",
    name: "Centro de mecanizado vertical, 3 ejes",
    year: "2020",
    shifts: "3 turnos",
  },
  {
    code: "CM-03",
    name: "Centro de mecanizado, 5 ejes",
    year: "2009",
    shifts: "3 turnos",
  },
  {
    code: "RE-01",
    name: "Rectificadora cilíndrica CNC",
    year: "2014",
    shifts: "2 turnos",
  },
  {
    code: "FC-01",
    name: "Fresadora convencional",
    year: "1998",
    shifts: "1 turno",
  },
];

const businessChallenges = [
  {
    number: "01",
    title: "Partes en papel",
    description:
      "Los datos del turno se pasan a hojas de cálculo días después.",
    color: "border-amber-400",
  },
  {
    number: "02",
    title: "Poca visibilidad diaria",
    description:
      "Cuesta saber qué máquinas están paradas o qué pedidos se retrasan.",
    color: "border-sky-400",
  },
  {
    number: "03",
    title: "Incidencias difíciles de analizar",
    description:
      "Las descripciones libres hacen complicado agrupar causas y detectar patrones.",
    color: "border-violet-400",
  },
  {
    number: "04",
    title: "Seguimiento manual de pedidos",
    description:
      "Los clientes llaman para preguntar por el estado de sus órdenes.",
    color: "border-teal-400",
  },
  {
    number: "05",
    title: "Información sin protección suficiente",
    description:
      "El intercambio de hojas de cálculo puede exponer datos de clientes y trabajadores.",
    color: "border-rose-400",
  },
  {
    number: "06",
    title: "Averías sin contexto",
    description:
      "Se necesitan datos para comparar máquinas y justificar mejoras de mantenimiento.",
    color: "border-orange-400",
  },
];

const profiles = [
  {
    icon: BarChart3,
    title: "Dirección y producción",
    description:
      "Consulta indicadores, órdenes de fabricación y evolución de la planta.",
    color: "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200",
  },
  {
    icon: CheckCircle2,
    title: "Calidad",
    description:
      "Registra inspecciones y no conformidades, y consulta información de producción.",
    color: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  },
  {
    icon: Wrench,
    title: "Operación",
    description:
      "Registra el parte del turno y las incidencias de su trabajo.",
    color:
      "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
  },
  {
    icon: PackageCheck,
    title: "Cliente",
    description:
      "Consulta solo sus pedidos y su estado, sin acceso a costes ni datos de otros clientes.",
    color:
      "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  },
];

const dataFiles = [
  { name: "maquinas.csv", content: "Parque de máquinas · 8 registros" },
  { name: "clientes.csv", content: "Clientes · 10 registros" },
  { name: "operarios.csv", content: "Personal · 22 registros históricos" },
  { name: "piezas.csv", content: "Catálogo de piezas · 30 referencias" },
  {
    name: "ordenes_fabricacion.csv",
    content: "Órdenes de fabricación · ≈ 570",
  },
  {
    name: "partes_produccion.csv",
    content: "Partes de producción · ≈ 6.300",
  },
  { name: "incidencias.csv", content: "Incidencias · ≈ 2.000" },
  {
    name: "inspecciones_calidad.csv",
    content: "Inspecciones de calidad · ≈ 2.900",
  },
  {
    name: "mantenimientos.csv",
    content: "Mantenimientos · ≈ 175",
  },
];

export default function TxirbilPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-100 text-slate-950 dark:from-teal-950 dark:via-slate-950 dark:to-cyan-950 dark:text-white">
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-400/15"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl dark:bg-sky-400/10"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-teal-800/15 bg-white/65 px-3.5 py-1.5 text-sm font-medium text-teal-900 transition hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-teal-100 dark:hover:bg-white/10"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Volver a inicio
          </Link>

          <div className="mt-6 max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-800 dark:text-teal-200">
              <Factory aria-hidden="true" className="h-4 w-4" />
              Empresa · Bizkaia
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              TXIRBIL Mecanizados
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-700 dark:text-slate-200 sm:text-lg">
              Taller de mecanizado de precisión por subcontratación. Una empresa
              familiar que transforma planos en piezas para sectores
              industriales exigentes.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Eólico",
                "Ferroviario",
                "Aeronáutico",
                "Hidráulico",
                "Sanitario",
              ].map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-teal-800/15 bg-white/60 px-3 py-1 text-xs font-medium text-teal-900 dark:border-white/15 dark:bg-white/5 dark:text-teal-50"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Datos principales de TXIRBIL"
        className="border-y border-border bg-card"
      >
        <div className="mx-auto max-w-6xl px-5 py-7 sm:px-8 sm:py-8">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-teal-800 dark:text-teal-200">
              Datos de empresa
            </h2>
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
              TXIRBIL Mecanizados S.L. · Bizkaia
            </p>
          </div>
          <div className="grid grid-cols-2 border-l border-t border-border md:grid-cols-4">
            {companyFacts.map(({ value, label }) => (
              <div
                key={label}
                className="min-w-0 border-b border-r border-border bg-background p-4 sm:p-5"
              >
                <p className="text-2xl font-bold text-teal-700 dark:text-teal-300 sm:text-3xl">
                  {value}
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className="grid gap-8 py-12 md:grid-cols-[0.8fr_1.2fr] md:py-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Quiénes somos
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Una planta con oficio y retos reales
            </h2>
          </div>
          <div className="space-y-4 text-base leading-7 text-muted-foreground">
            <p>
              TXIRBIL Mecanizados S.L. es una empresa ficticia situada en la
              margen izquierda de Bizkaia. Fundada en 1994, es un taller de
              segunda generación especializado en fabricar piezas a plano para
              otras empresas. Cuenta con certificación ISO 9001 y está en
              proceso de obtener la EN 9100.
            </p>
            <p>
              Su equipo reúne producción, calidad, mantenimiento y oficina
              técnica. Las máquinas críticas trabajan en varios turnos, por lo
              que registrar bien cada parte ayuda a entender qué ocurre entre un
              turno y el siguiente.
            </p>
            <p>
              La plataforma TXIRBIL Planta 4.0 busca sustituir registros
              dispersos en papel y Excel por información organizada, útil para
              mejorar la producción, la calidad y el mantenimiento.
            </p>
          </div>
        </section>

        <section className="border-t border-border/70 py-12 md:py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
              El punto de partida
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              ¿Qué necesita mejorar la planta?
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Estos son los retos que dan sentido a TXIRBIL Planta 4.0, según el
              dosier de la empresa.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {businessChallenges.map(({ number, title, description, color }) => (
              <article
                key={number}
                className={`rounded-2xl border border-border/70 border-l-4 ${color} bg-card p-5 shadow-sm`}
              >
                <span className="text-xs font-bold tracking-[0.15em] text-muted-foreground">
                  RETO {number}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border/70 py-12 md:py-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700 dark:text-sky-300">
                Medios productivos
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Ocho máquinas, varios procesos
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              La ficha muestra el tipo, año y turnos habituales. No incluye
              tarifas horarias ni datos de producción en vivo.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {machines.map(({ code, name, year, shifts }) => (
              <article
                key={code}
                className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-4 transition hover:border-teal-500/40 hover:shadow-md sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200">
                  <Wrench aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold">{name}</h3>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                      {code}
                    </span>
                  </div>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span>Año: {year}</span>
                    <span>{shifts}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border/70 py-12 md:py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
              Perfiles de uso
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Cada rol, con su información
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              La plataforma se plantea con permisos distintos para proteger la
              información comercial y los datos del personal.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profiles.map(({ icon: Icon, title, description, color }) => (
              <article
                key={title}
                className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border/70 py-12 md:py-14">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                Datos del proyecto
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                De los registros a las decisiones
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Los archivos de ejemplo abarcan de enero de 2025 a noviembre de
                2026. Son datos ficticios preparados para analizar la actividad
                de la planta.
              </p>
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-300/60 bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
                <CalendarDays
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0"
                />
                <p>
                  Los volúmenes son aproximados y describen los ficheros de
                  origen; no son cifras actuales ni resultados en tiempo real.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {dataFiles.map(({ name, content }) => (
                <article
                  key={name}
                  className="rounded-xl border border-border/70 bg-card p-4"
                >
                  <p className="break-all font-mono text-xs font-semibold text-teal-800 dark:text-teal-200">
                    {name}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{content}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/70 py-12 md:py-14">
          <div className="grid gap-8 lg:grid-cols-2">
            <article className="rounded-3xl bg-gradient-to-br from-teal-800 to-slate-900 p-6 text-white shadow-xl sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-teal-200">
                <BarChart3 aria-hidden="true" className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-bold">
                Qué quiere medir la dirección
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-teal-50">
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <strong>OEE:</strong> disponibilidad × rendimiento ×
                    calidad, comparado por máquina.
                  </span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <strong>OTD:</strong> órdenes terminadas a tiempo frente al
                    total de órdenes terminadas.
                  </span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    Rechazos, horas de parada, coste de no calidad y efecto del
                    mantenimiento.
                  </span>
                </li>
              </ul>
            </article>

            <article className="rounded-3xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200">
                <Sparkles aria-hidden="true" className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-bold">
                IA y seguridad desde el diseño
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground">
                <p className="flex gap-3">
                  <ClipboardList
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-300"
                  />
                  Clasificación de incidencias y un asistente para consultar
                  información de planta.
                </p>
                <p className="flex gap-3">
                  <LockKeyhole
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-300"
                  />
                  Inicio de sesión, permisos por rol y protección de datos
mediante políticas de acceso.
                </p>
                <p className="flex gap-3">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-700 dark:text-teal-300"
                  />
                  La IA debe recibir solo los datos necesarios y las respuestas
                  deben identificarse como generadas por IA.
                </p>
              </div>
            </article>
          </div>

          <p className="mt-8 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
            <Users aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            Esta ficha evita nombres de personas y tarifas horarias; resume el
            dosier de empresa y los ficheros de ejemplo del proyecto.
          </p>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
