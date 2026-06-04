import { Container } from "./ui";
import { company } from "@/lib/site";
import { Phone, ArrowRight, Clock } from "./icons";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand/25 blur-[130px]" />
      </div>
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="reveal max-w-xl">
            <span className="label label-light">Persönliche Beratung</span>
            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Sprechen Sie mit unseren Walzen-Spezialisten.
            </h2>
            <p className="mt-4 text-white/65">
              Ob Neuanfertigung, Umbau oder Service – unsere Ingenieure finden die passende Lösung für Ihre
              Anforderung. Auch im Notfall, rund um die Uhr.
            </p>
          </div>

          <div className="reveal w-full max-w-sm space-y-4">
            <a href={`tel:${company.phone}`} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 transition-colors hover:border-white/40">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-brand text-white">
                <Phone width={20} height={20} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-white/50">Zentrale</span>
                <span className="block font-semibold">{company.phone}</span>
              </span>
            </a>
            <a href={`tel:${company.hotline}`} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 transition-colors hover:border-white/40">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-brand text-white">
                <Clock width={20} height={20} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-white/50">24-Stunden-Service</span>
                <span className="block font-semibold">{company.hotline}</span>
              </span>
            </a>
            <Link href="/kontakt" className="btn bg-white font-bold text-ink hover:bg-white/90 w-full">
              Zum Kontaktformular <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
