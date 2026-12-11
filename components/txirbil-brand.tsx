import Link from "next/link";

type TxirbilBrandProps = {
  href?: string;
  compact?: boolean;
  light?: boolean;
  accent?: "orange" | "teal";
};

export function TxirbilBrand({
  href = "/",
  compact = false,
  light = false,
  accent = "orange",
}: TxirbilBrandProps) {
  const accentClass =
    accent === "teal" ? "stroke-teal-700 dark:stroke-teal-300" : "";

  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-3 ${
        light ? "text-white" : "text-foreground"
      }`}
      aria-label="TXIRBIL Planta 4.0, inicio"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="h-10 w-10 shrink-0"
        fill="none"
      >
        <path
          d="M20 3.5 36.5 13v14L20 36.5 3.5 27V13L20 3.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          className={accentClass}
          d="M26.8 13.3a9 9 0 1 0 0 13.4 6.2 6.2 0 1 1 0-13.4Z"
          stroke="#E85D04"
          strokeWidth="2.5"
          strokeLinecap="square"
        />
        <path
          className={accentClass}
          d="M20 20h12M28 16l4 4-4 4"
          stroke="#E85D04"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-sm font-bold tracking-[0.24em]">TXIRBIL</span>
        {!compact && (
          <span
            className={`mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] ${
              light ? "text-white/60" : "text-muted-foreground"
            }`}
          >
            Planta 4.0
          </span>
        )}
      </span>
    </Link>
  );
}
