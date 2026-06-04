import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, SpecTable } from "@/components/ui";

export const metadata: Metadata = { title: "Produktion" };

const maschinen = [
  {
    num: "01",
    name: "Tieflochbohren",
    model: "CNC-Tieflochbohrautomat Safop 168 CNC",
    img: "/images/seitenbilder/produktion1.png",
    rows: [
      ["Steuerung", "Siemens 820 T"],
      ["Werkstück max.", "Ø 2.000 × 12.000 mm"],
      ["Werkstückgewicht", "max. 50 Tonnen"],
      ["Bohrspindeln", "196 Stück"],
      ["Bohrtiefe", "max. 120 mm"],
      ["Bohrdurchmesser", "3,5 – 15 mm"],
      ["Oberflächengüte", "RT = 6 / RA = 1"],
    ] as [string, string][],
  },
  {
    num: "02",
    name: "Walzendrehen",
    model: "Tacci NV-NCC 1650/3 × 12000 CNC",
    img: "/images/seitenbilder/walzentechnologie2.jpg",
    rows: [
      ["Steuerung", "Siemens 840 T"],
      ["Spitzenweite", "12.000 mm"],
      ["Drehdurchmesser", "max. 1.680 mm"],
      ["Werkstückgewicht", "max. 40 Tonnen"],
      ["Hauptantrieb", "60 kW"],
      ["Revolver", "12 angetriebene Werkzeuge / C-Achse"],
    ] as [string, string][],
  },
  {
    num: "03",
    name: "Walzenschleifen",
    model: "CNC Walzenschleifzentrum",
    img: "/images/seitenbilder/schleifen1.png",
    rows: [
      ["Steuerung", "HCC – Siemens S7"],
      ["Schleiflänge", "9.500 mm"],
      ["Schleifdurchmesser", "300 – 2.500 mm"],
      ["Werkstückgewicht", "max. 50 Tonnen"],
      ["Inspektion", "Vollmer-Mess-Sonden"],
    ] as [string, string][],
  },
  {
    num: "04",
    name: "Dynamisches Auswuchten",
    model: "Walzenauswuchtmaschine",
    img: "/images/seitenbilder/wuchten1.jpg",
    rows: [
      ["Steuerung", "Messelektronik B10"],
      ["Werkstück", "Ø 2.500 × 12.000 mm"],
      ["Werkstückgewicht", "bis 20 Tonnen"],
      ["Bandantrieb", "65 kW"],
      ["Wuchtgeschwindigkeit", "bis 3.000 m/min"],
      ["Wuchtebenen", "3 Ebenen, Laser-Messeinrichtung"],
    ] as [string, string][],
  },
  {
    num: "05",
    name: "Walzenprüfstand",
    model: "Hochmoderner Prüfstand",
    img: "/images/seitenbilder/produktion3.png",
    rows: [
      ["Steuerung", "Siemens / Hydraulik Bosch-Rexroth"],
      ["Werkstück", "Ø 2.000 × 14.000 mm"],
      ["Werkstückgewicht", "bis 80 Tonnen"],
      ["Bandantrieb", "500 kW"],
      ["Zonenmessungen", "bis 64 Zonen"],
      ["Schwingungsmessung", "bis 2.000 m/min"],
    ] as [string, string][],
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Produktion"
        breadcrumb={[{ label: "Über uns", href: "/unternehmen" }]}
        intro="Wir entwickeln, konstruieren und fertigen exakt nach Ihren Vorgaben – auf modernsten 3D-CAD-Anlagen und einem hochmodernen Werkzeugmaschinenpark."
      />

      {/* Intro-Statement */}
      <section className="py-20">
        <Container>
          <div className="reveal mx-auto max-w-3xl text-center">
            <span className="label justify-center">Unser ganzer Stolz</span>
            <h2 className="mt-5 text-4xl font-bold sm:text-5xl">Der hochmoderne Maschinenpark</h2>
            <p className="mt-5 text-muted">
              Nur das Beste ist uns für die Bearbeitung und Herstellung unseres Produktprogramms gut genug. Mit Gun-
              Drilling-Center, Dreh- und Schleifzentren, Wuchtmaschine und Walzenprüfstand sind wir bestens für jede
              Anforderung gerüstet.
            </p>
          </div>
        </Container>
      </section>

      {/* Maschinen – alternierend Bild/Daten */}
      <section className="pb-24">
        <Container>
          <div className="space-y-20">
            {maschinen.map((m, i) => (
              <div key={m.name} className="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                    <Image src={m.img} alt={m.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
                  </div>
                  <span className="absolute -left-3 -top-5 text-7xl font-extrabold text-brand/10 lg:text-8xl">{m.num}</span>
                </div>
                <div className={i % 2 ? "lg:order-1" : ""}>
                  <span className="text-sm font-bold text-brand/40">{m.num}</span>
                  <h3 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">{m.name}</h3>
                  <p className="mt-1 text-sm font-medium text-brand">{m.model}</p>
                  <div className="mt-6">
                    <SpecTable rows={m.rows} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
