import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, Eyebrow, SpecTable } from "@/components/ui";

export const metadata: Metadata = { title: "Weitere Walzen" };

const walzen = [
  "Brustwalzen", "Formierwalzen", "Kühlwalzen", "Registerwalzen",
  "Tragtrommeln", "Siebantriebswalzen", "Sektionsleitwalzen", "Leitwalzen",
  "Prägewalzen", "Belastungswalzen", "Heizwalzen", "Tragwalzen",
  "Lagerungen für alle Walzen", "Abzugswalzen", "Tamboure",
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Weitere Walzen"
        breadcrumb={[{ label: "Walzentechnologie", href: "/walzentechnologie" }]}
        intro="Innovation im Programm: unser zusätzliches Walzenprogramm – von der Brustwalze bis zum Tambour."
      />

      {/* Bild + Programm */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <Eyebrow>Das zusätzliche Programm</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Für jede Position in der Maschine</h2>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                Über die Kernprodukte hinaus fertigen wir ein breites Spektrum an Funktionswalzen – exakt nach
                Kundenvorgaben oder in enger Zusammenarbeit konstruiert.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {walzen.map((w) => (
                  <span key={w} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink/80">
                    {w}
                  </span>
                ))}
              </div>
            </div>
            <div className="reveal-x relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/seitenbilder/weitere_walzen.png" alt="Zusätzliches Walzenprogramm von MWN" fill className="object-cover" />
            </div>
          </div>
        </Container>
      </section>

      {/* Tamboure-Highlight mit Bild */}
      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="reveal-x relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/seitenbilder/walzentechnologie5.jpg" alt="Tambour von MWN" fill className="object-cover" />
            </div>
            <div className="reveal">
              <Eyebrow>Highlight</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Neue Geschwindigkeitsrekorde – unsere Tamboure</h2>
              <p className="mt-5 text-muted">
                Komplett mit Lagerungen und Antriebselement gefertigt – für höchste Produktionsgeschwindigkeiten.
              </p>
              <div className="mt-7">
                <SpecTable
                  rows={[
                    ["Durchmesser", "1.850 mm"],
                    ["Bahnlänge", "bis 12.000 mm"],
                    ["Geschwindigkeit", "bis 3.000 m/min"],
                    ["Ausstattung", "komplett mit Lagerungen & Antrieb"],
                  ]}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
