import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import { products, stats, whyChoose } from "@/lib/site";
import { ArrowRight, Droplet, Layers, Cog } from "@/components/icons";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />

      {/* ============ PRODUKTE ============ */}
      <section className="py-24">
        <Container>
          <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
            <div className="reveal">
              <span className="label">01 — Unser Programm</span>
              <h2 className="mt-5 max-w-xl text-4xl font-bold leading-[1.05] sm:text-5xl">Walzen für jede Aufgabe</h2>
            </div>
            <Link href="/walzentechnologie" className="reveal group flex items-center gap-2 text-sm font-semibold text-brand">
              Gesamtes Programm <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p, i) => (
              <Link
                key={p.href}
                href={p.href}
                className={`reveal reveal-d${i + 1} group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-xs font-bold text-brand">
                    0{i + 1}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    Mehr erfahren <ArrowRight width={15} height={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ============ ANSPRUCH + STATS ============ */}
      <section className="border-y border-line bg-mist py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center reveal">
            <span className="label justify-center">02 — Unser Anspruch</span>
            <p className="mt-6 text-2xl font-medium leading-snug text-ink sm:text-[2rem] sm:leading-[1.3]">
              „Extremen Ansprüchen gerecht werden.“ Bei Maschinengeschwindigkeiten bis{" "}
              <span className="text-brand">2.500 m/min</span> und Bahnbreiten bis{" "}
              <span className="text-brand">12 m</span> muss alles reibungslos funktionieren.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
            {stats.map((s, i) => (
              <div key={s.label} className={`reveal reveal-d${(i % 3) + 1} bg-white p-6 text-center`}>
                <div className="text-3xl font-bold text-brand sm:text-4xl">{s.value}</div>
                <div className="mt-1.5 text-xs text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ============ SCHWERPUNKTE ============ */}
      <section className="py-24">
        <Container>
          <div className="reveal text-center">
            <span className="label justify-center">03 — Schwerpunkte</span>
            <h2 className="mt-5 text-4xl font-bold sm:text-5xl">Kompetenz auf den Punkt</h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Link
              href="/walzentechnologie/saugwalzen"
              className="reveal group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-9 text-white"
            >
              <Image src="/images/seitenbilder/saugwalzen1.jpg" alt="Saugwalzen" fill className="object-cover opacity-45 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
              <div className="relative">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">Spezialgebiet</span>
                <h3 className="mt-3 text-3xl font-bold">Saugwalzen & Saugwalzenmäntel</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                  Durchmesser bis 2.200 mm, Bahnlänge bis 12.000 mm – aus erstklassigen Duplex-Edelstählen, tieflochgebohrt in bewährter MWN-Qualität.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                  Entdecken <ArrowRight width={15} height={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            <div className="grid gap-6">
              <SquareCard
                href="/service"
                title="Rundum-Service"
                text="Tests, Grundwartung, Wuchten, Schleifen & Modernisierung für alle Walzentypen."
                img="/images/seitenbilder/service1.png"
                delay={1}
              />
              <SquareCard
                href="/walzentechnologie/innovationen"
                title="Innovationen im Programm"
                text="Modular Water Management, Oberflächendesign und modernste Werkstoffe."
                img="/images/seitenbilder/innovationen1.jpg"
                delay={2}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ============ INNOVATIONEN – Vollbreite, dunkel ============ */}
      <section className="relative overflow-hidden bg-ink py-24 text-white">
        <div className="pointer-events-none absolute inset-0">
          <Image src="/images/hero/produktion1.jpg" alt="" fill className="object-cover opacity-15" />
          <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand/30 blur-[140px]" />
        </div>
        <Container className="relative">
          <div className="reveal max-w-2xl">
            <span className="label label-light">Innovation im Programm</span>
            <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">Wir denken Walzen weiter.</h2>
            <p className="mt-5 text-white/65">
              Mit modernster Technik und neuen Werkstoffen eröffnen wir völlig neue Wege in der Walzentechnologie –
              für konstantes Betriebsverhalten und maximale Entwässerungsleistung.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              { icon: Droplet, t: "Modular Water Management", d: "Schabersysteme, Wasserwannen und Reinigungsspritzrohre – innen wie außen, fest oder oszillierend." },
              { icon: Layers, t: "Oberflächendesign", d: "Maßgeschneiderte Oberflächen für Saugwalzenmäntel und Funktionswalzen – in Metall, Gummi oder Polyurethan." },
              { icon: Cog, t: "Werkstoffe", d: "Glas- und kohlefaserverstärkte Kunststoffe sowie verschleißfeste Beschichtungen mit Wolframcarbid." },
            ].map(({ icon: Icon, t, d }, i) => (
              <div key={t} className={`reveal reveal-d${i + 1} border-t border-white/15 pt-6`}>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-brand-400">
                  <Icon width={24} height={24} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{d}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-12">
            <Link href="/walzentechnologie/innovationen" className="btn-ghost-light">
              Alle Innovationen entdecken <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </Container>
      </section>

      {/* ============ QUALITÄT & REFERENZEN – neu ============ */}
      <section className="py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="reveal-x">
              <span className="label">04 — Qualität & Referenzen</span>
              <h2 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl">
                Weltweit im Einsatz,<br />weltweit bewährt.
              </h2>
              <p className="mt-6 text-muted">
                Bis heute hat MWN ca. <strong className="text-ink">400 komplette Saugwalzen</strong> und{" "}
                <strong className="text-ink">2.000 Saugwalzenmäntel</strong> weltweit geliefert. Zu unseren Kunden
                gehören alle namhaften Papierfabriken auf der ganzen Welt.
              </p>

              <div className="mt-10 divide-y divide-line border-y border-line">
                {whyChoose.map((w, i) => (
                  <div key={w.title} className="flex gap-6 py-5">
                    <span className="text-sm font-bold text-brand/40">0{i + 1}</span>
                    <div>
                      <h3 className="font-semibold text-ink">{w.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{w.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card">
                <Image src="/images/seitenbilder/qualitaet1.jpg" alt="Qualität bei MWN" fill className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-8 pt-20">
                  <div className="grid grid-cols-2 gap-6 text-white">
                    <Metric value="~400" label="Saugwalzen weltweit" />
                    <Metric value="2.000" label="Saugwalzenmäntel" />
                    <Metric value="ISO 9001" label="zertifiziert" />
                    <Metric value="bis 80 t" label="Walzengewicht geprüft" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-brand-400">{value}</div>
      <div className="mt-0.5 text-xs text-white/70">{label}</div>
    </div>
  );
}

function SquareCard({ href, title, text, img, delay }: { href: string; title: string; text: string; img: string; delay: number }) {
  return (
    <Link
      href={href}
      className={`reveal reveal-d${delay} group flex items-center gap-5 overflow-hidden rounded-3xl border border-line bg-white p-5 transition-all hover:shadow-card`}
    >
      <div className="relative h-28 w-32 flex-none overflow-hidden rounded-2xl bg-mist">
        <Image src={img} alt={title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-muted">{text}</p>
        <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand">
          Mehr <ArrowRight width={14} height={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
