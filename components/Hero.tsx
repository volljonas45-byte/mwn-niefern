import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "./icons";

export default function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[640px] flex-col justify-end overflow-hidden bg-ink">
      {/* Hintergrundbild mit langsamem Ken-Burns-Zoom */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/walzentechnologie1.jpg"
          alt="MWN Saugwalze – Walzentechnologie im Detail"
          fill
          priority
          sizes="100vw"
          className="kenburns object-cover"
        />
        {/* Overlays für Tiefe & Lesbarkeit */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/20 to-transparent" />
      </div>

      {/* Inhalt */}
      <div className="relative z-10 pb-16 pt-32 sm:pb-20">
        <div className="container-x">
          <p className="hero-fade hero-fade-1 mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/55">
            <span className="h-px w-7 bg-brand-400" />
            Niefern bei Pforzheim · Papierindustrie · seit 1909
          </p>

          <h1 className="hero-fade hero-fade-2 max-w-4xl text-[clamp(2.6rem,8vw,6.2rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-white">
            Saugwalzen<br />
            in <span className="text-brand-400">Perfektion.</span>
          </h1>

          <div className="hero-fade hero-fade-3 mt-9 flex flex-wrap gap-3">
            <Link href="/kontakt" className="btn bg-white font-bold text-ink hover:bg-white/90">
              Projekt anfragen
            </Link>
            <Link href="/walzentechnologie" className="btn-ghost-light">
              Unsere Walzen <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Fußleiste: Claim + Beschreibung */}
      <div className="hero-fade hero-fade-4 relative z-10 border-t border-white/10 py-6">
        <div className="container-x flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-0.5 text-xs font-semibold uppercase tracking-wider text-white/55">
            <span>Konstruktion.</span>
            <span>Fertigung.</span>
            <span>Service.</span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/50">
            MWN gehört zu den weltweit führenden Spezialisten für Saugwalzen und Funktionswalzen der Papier-,
            Pappe-, Zellstoff- und Folienindustrie. Über 100 Jahre Ingenieurskunst — Made in Niefern.
          </p>
        </div>
      </div>
    </section>
  );
}
