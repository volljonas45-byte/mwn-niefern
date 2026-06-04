import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, FeatureBullet } from "@/components/ui";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = { title: "Walzentechnologie" };

const specs = [
  ["bis 2.500 m/min", "Maschinengeschwindigkeit"],
  ["bis 12 m", "Bahnbreite"],
  ["bis Ø 2.200 mm", "Walzendurchmesser"],
  ["bis 12.000 mm", "Bahnlänge"],
];

const typen = [
  {
    num: "01",
    name: "Saugwalzen",
    img: "/images/seitenbilder/saugwalzen1.jpg",
    href: "/walzentechnologie/saugwalzen",
    text: "Unser Spezialgebiet: Saugwalzen und Saugwalzenmäntel – wirkungsvolle Entwässerungselemente, für jede Einbausituation individuell gefertigt.",
    bullets: ["Durchmesser bis 2.200 mm, Länge bis 12.000 mm", "Duplex-Edelstahl, tieflochgebohrt", "9 Bauarten von Saugbrust- bis Transportsaugwalze"],
  },
  {
    num: "02",
    name: "Presswalzen",
    img: "/images/seitenbilder/presswalzen1.png",
    href: "/walzentechnologie/presswalzen",
    text: "Buchstäblich leistungsstark: Presswalzen für höchste Liniendrücke, mit allen Funktionsbezügen und Oberflächenbearbeitungen.",
    bullets: ["Liniendruck bis 500 kN/m", "Durchmesser bis 2.000 mm, Schenkel bis 12.000 mm", "Rillung & Flex-Groove, Bezüge bis 80 t"],
  },
  {
    num: "03",
    name: "Breitstreckwalzen",
    img: "/images/seitenbilder/breitstreckwalzen.png",
    href: "/walzentechnologie/breitstreckwalzen",
    text: "Für faltenfreie Bahnführung – in Stahl, Edelstahl oder mit Gummimantel, mit fixem oder variablem Bogen für jeden Klimabereich.",
    bullets: ["Fixer & variabler Bogen", "Für Feucht-, Trocken- und Nassbereich", "Stützlager als Steh- und Flanschlager"],
  },
  {
    num: "04",
    name: "Weitere Walzen",
    img: "/images/seitenbilder/walzentechnologie3.jpg",
    href: "/walzentechnologie/weitere-walzen",
    text: "Unser zusätzliches Walzenprogramm – von Brust-, Kühl- und Heizwalzen bis zu Tambouren für neue Geschwindigkeitsrekorde.",
    bullets: ["15+ weitere Walzentypen", "Tamboure bis 3.000 m/min", "Komplett mit Lagerungen & Antrieb"],
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Walzentechnologie"
        intro="Die Herstellung, Bearbeitung und Verarbeitung von Papierbahnen, Folien oder Vliesen stellt höchste Anforderungen – denen MWN in jeder Beziehung gerecht wird."
      />

      {/* Intro + Eckwerte */}
      <section className="py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <span className="label">Extremen Ansprüchen gerecht werden</span>
              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">Weltweit führend in Funktionswalzen</h2>
            </div>
            <div className="reveal space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                MWN mit Stammsitz in Niefern bei Pforzheim gehört zu den weltweit führenden Spezialisten für die
                Konstruktion und Fertigung von Saugwalzen und Funktionswalzen. Damit sind wir seit über 100 Jahren
                einer der kompetentesten Partner der Papier-, Pappe-, Zellstoff- und Folienindustrie.
              </p>
              <p>
                Wichtig für unsere Kunden sind dabei Zuverlässigkeit und Langlebigkeit, denn der Produktionsprozess
                „Rund um die Uhr“ erfordert eine hohe Verfügbarkeit.
              </p>
            </div>
          </div>

          <div className="reveal mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
            {specs.map(([v, l]) => (
              <div key={l} className="bg-white p-6">
                <div className="text-2xl font-bold text-brand sm:text-3xl">{v}</div>
                <div className="mt-1.5 text-xs text-muted">{l}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Walzentypen – editorialer Showcase */}
      <section className="pb-24">
        <Container>
          <div className="space-y-20">
            {typen.map((t, i) => (
              <div key={t.num} className="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Link href={t.href} className={`group relative ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                    <Image src={t.img} alt={t.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                  </div>
                  <span className="absolute -left-2 -top-6 text-7xl font-extrabold text-brand/10 lg:text-8xl">{t.num}</span>
                </Link>
                <div className={i % 2 ? "lg:order-1" : ""}>
                  <span className="label">{t.num} — Walzentyp</span>
                  <h3 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">{t.name}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{t.text}</p>
                  <ul className="mt-6 space-y-3">
                    {t.bullets.map((b) => (
                      <FeatureBullet key={b}>{b}</FeatureBullet>
                    ))}
                  </ul>
                  <Link href={t.href} className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    {t.name} entdecken
                    <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Innovationen-Band */}
      <section className="relative overflow-hidden bg-ink py-20 text-white">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand/30 blur-[140px]" />
        <Container className="relative">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="reveal max-w-xl">
              <span className="label label-light">Innovation im Programm</span>
              <h2 className="mt-5 text-3xl font-bold sm:text-4xl">Modular Water Management & mehr</h2>
              <p className="mt-4 text-white/65">
                Intelligente Lösungen in- und außerhalb der Saugwalze, maßgeschneidertes Oberflächendesign und
                modernste Werkstoffe – profitieren Sie von unserer Erfahrung.
              </p>
            </div>
            <Link href="/walzentechnologie/innovationen" className="btn bg-white font-bold text-ink hover:bg-white/90">
              Innovationen entdecken <ArrowRight width={16} height={16} />
            </Link>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
