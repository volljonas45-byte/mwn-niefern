import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import MapEmbed from "@/components/MapEmbed";
import { Container } from "@/components/ui";
import { stats, company } from "@/lib/site";
import { MapPin } from "@/components/icons";

export const metadata: Metadata = { title: "Über uns" };

const journey = [
  {
    year: "1909",
    title: "Die Gründung",
    text: "MWN wird gegründet und spezialisiert sich von Beginn an auf die Herstellung innovativer Walzen für die Papierindustrie.",
    img: "/images/seitenbilder/unternehmen1.png",
  },
  {
    year: "1950er",
    title: "Erste Mehrspindel-Bohrmaschine",
    text: "Die erste Mehrspindel-Bohrmaschine zur Herstellung von Saugwalzenmänteln geht in Betrieb – ein Meilenstein in der Fertigung.",
    img: "/images/seitenbilder/unternehmen2.png",
  },
  {
    year: "1990er",
    title: "Computergesteuerte Fertigung",
    text: "Erweiterung der Kapazitäten um einen computergesteuerten Tiefloch-Bohrautomaten sowie einen neuen Werkzeugmaschinenpark.",
    img: "/images/seitenbilder/produktion1.png",
  },
  {
    year: "2010",
    title: "Neue Fertigungshalle",
    text: "Eine neue Halle mit 2.000 m² bringt die Gesamtproduktionsfläche auf 7.600 m². Eine Krananlage mit 25 m Spannweite und 80 t Traglast ermöglicht völlig neue Größendimensionen.",
    img: "/images/seitenbilder/unternehmen3.png",
  },
  {
    year: "Heute",
    title: "Weltweit aktiv",
    text: "Überall dort, wo es Papier gibt, ist MWN zu Hause. Kunden in Nord- und Südamerika betreuen wir über ein eigenes Vertriebsbüro – ein topmoderner Prüfstand garantiert 100 % Qualität.",
    img: "/images/seitenbilder/unternehmen4.png",
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Über uns"
        intro="Wer Geschichten aus aller Welt lesbar macht, schreibt selbst weltweit Geschichte – die Papierindustrie braucht Innovationen. Seit 1909 liefern wir sie."
      />

      {/* Intro */}
      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="reveal-x relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/seitenbilder/home1.png" alt="MWN in Niefern" fill className="object-cover" />
            </div>
            <div className="reveal">
              <span className="label">Über MWN</span>
              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">Innovationskurs seit über 100 Jahren</h2>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted">
                <p>
                  Seit der Gründung im Jahr 1909 ist MWN spezialisiert auf die Herstellung innovativer Walzen.
                  Heute gehören Konstruktion und Herstellung von Saugwalzen und Saugwalzenmänteln zu unseren
                  absoluten Stärken.
                </p>
                <p>
                  Hervorragende Lösungen werden durch motivierte Menschen und moderne Technologie möglich. Fachlich
                  hochqualifizierte Mitarbeiter und modernste Technik garantieren den hohen technischen Stand aller
                  MWN-Produkte – gleich an welchem Ort der Welt Sie arbeiten.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Kennzahlen */}
      <section className="border-y border-ink-line bg-ink py-16 text-white">
        <Container>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {stats.map((s, i) => (
              <div key={s.label} className={`reveal reveal-d${(i % 3) + 1} text-center`}>
                <div className="text-3xl font-bold text-brand-400 sm:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs text-white/55">{s.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Der Weg – vertikale Timeline */}
      <section className="py-24">
        <Container>
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="label justify-center">Unser Weg</span>
            <h2 className="mt-5 text-4xl font-bold sm:text-5xl">Über ein Jahrhundert Walzentechnik</h2>
          </div>

          <div className="relative mx-auto mt-16 max-w-4xl">
            {/* Mittellinie */}
            <div className="absolute left-[19px] top-2 h-full w-px bg-line md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12 md:space-y-20">
              {journey.map((step, i) => {
                const left = i % 2 === 0;
                return (
                  <div key={step.year} className="reveal relative grid gap-6 pl-14 md:grid-cols-2 md:items-center md:gap-12 md:pl-0">
                    {/* Punkt auf der Mittellinie */}
                    <span className="absolute left-[11px] top-2 z-10 h-4 w-4 rounded-full border-4 border-white bg-brand shadow md:left-1/2 md:-translate-x-1/2" />

                    {/* Textblock */}
                    <div className={`${left ? "md:order-1 md:pr-14 md:text-right" : "md:order-2 md:pl-14 md:text-left"}`}>
                      <span className="text-3xl font-extrabold text-brand">{step.year}</span>
                      <h3 className="mt-2 text-xl font-semibold text-ink">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                    </div>

                    {/* Bildblock */}
                    <div className={`${left ? "md:order-2 md:pl-14" : "md:order-1 md:pr-14"}`}>
                      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-card">
                        <Image src={step.img} alt={step.title} fill className="object-cover" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Standort + Google Maps */}
      <section className="border-t border-line bg-mist py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="reveal">
              <span className="label">Standort</span>
              <h2 className="mt-5 text-3xl font-bold sm:text-4xl">Hier finden Sie uns</h2>
              <div className="mt-6 flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                  <MapPin width={20} height={20} />
                </span>
                <div className="text-[15px] leading-relaxed text-ink">
                  <strong>{company.name}</strong>
                  <br />
                  {company.street}
                  <br />
                  {company.zip} {company.city}, {company.country}
                </div>
              </div>
            </div>
            <div className="reveal overflow-hidden rounded-3xl border border-line shadow-card">
              <MapEmbed className="h-80 w-full" />
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
