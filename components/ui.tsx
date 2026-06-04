import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container-x ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-500">
      <span className="h-px w-6 bg-brand-400" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>{intro}</p>
      )}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "ghost-light";
}) {
  const cls =
    variant === "primary" ? "btn-primary" : variant === "ghost-light" ? "btn-ghost-light" : "btn-ghost";
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function FeatureBullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-50 text-brand">
        <ArrowRight width={13} height={13} />
      </span>
      <span className="text-[15px] leading-relaxed text-ink/80">{children}</span>
    </li>
  );
}

export function SpecTable({ rows }: { rows: [string, string][] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <table className="w-full text-sm">
        <tbody>
          {rows.map(([k, v], i) => (
            <tr key={k} className={i % 2 ? "bg-mist/50" : "bg-white"}>
              <td className="w-1/2 border-b border-line px-5 py-3 font-medium text-ink/70">{k}</td>
              <td className="border-b border-line px-5 py-3 font-semibold text-ink">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
