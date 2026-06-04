import Link from "next/link";
import { Container } from "./ui";

export default function PageHeader({
  title,
  intro,
  breadcrumb = [],
}: {
  title: string;
  intro?: string;
  breadcrumb?: { label: string; href: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink pt-36 pb-20 text-white">
      {/* dekorativer Hintergrund */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />
        <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-brand-500/20 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>
      <Container className="relative">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-white/50">
          <Link href="/" className="hover:text-white">Home</Link>
          {breadcrumb.map((b) => (
            <span key={b.href} className="flex items-center gap-2">
              <span>/</span>
              <Link href={b.href} className="hover:text-white">{b.label}</Link>
            </span>
          ))}
          <span>/</span>
          <span className="text-brand-200">{title}</span>
        </nav>
        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.1] sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>}
      </Container>
    </section>
  );
}
