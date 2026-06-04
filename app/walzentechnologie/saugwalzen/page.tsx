import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import Image from "next/image";
import { Container, Eyebrow, FeatureBullet, SpecTable } from "@/components/ui";
import ImageText from "@/components/ImageText";

export const metadata: Metadata = { title: "Saugwalzen & Saugwalzenmäntel" };

const typen = [
  "Saugbrustwalzen",
  "Formiersaugwalzen",
  "Siebsaugwalzen",
  "Pick-up Saugwalzen",
  "Zentralsaugpresswalzen",
  "Filzsaugwalzen",
  "Sauganpresswalzen",
  "Saugleitwalzen in der Trockenpartie",
  "Transportsaugwalzen zur Bahnfixierung bis 2.500 m/min und bis 12 m Siebbreite",
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Saugwalzen & Saugwalzenmäntel"
        breadcrumb={[{ label: "Walzentechnologie", href: "/walzentechnologie" }]}
        intro="Unser Spezialgebiet: Saugwalzen und Saugwalzenmäntel – für jede Einbausituation individuell gefertigt."
      />

      <ImageText
        eyebrow="Präzision im Überblick"
        title="Wirkungsvolle Entwässerung in jeder Papiermaschine"
        image="/images/seitenbilder/saugwalzen1.jpg"
        imageAlt="Saugwalze von MWN"
      >
        <p>
          Zu den wichtigsten Komponenten moderner, komplexer Fertigungsanlagen für Papier, Pappe und Folien zählen
          Saugwalzen, Saugwalzenmäntel und Funktionswalzen.
        </p>
        <p>
          Die verschiedenen Saugwalzen sind eigenständige, sehr wirkungsvolle Entwässerungselemente bei allen
          Papiermaschinen – zur Trockengehaltssteigerung der Papierbahn und zur Erhöhung der Festigkeit.
        </p>
        <p>
          Saugwalzenmäntel fertigen wir aus erstklassigen Duplex-Edelstählen, tieflochgebohrt in bewährter
          MWN-Qualität.
        </p>
      </ImageText>

      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>Unser Produktprogramm</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Diese Saugwalzen produzieren wir</h2>
              <ul className="mt-8 space-y-3">
                {typen.map((t) => (
                  <FeatureBullet key={t}>{t}</FeatureBullet>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Dimensionen</h3>
              <div className="mt-4">
                <SpecTable
                  rows={[
                    ["Durchmesser", "bis 2.200 mm"],
                    ["Bahnlänge", "bis 12.000 mm"],
                    ["Werkstoff Mantel", "Duplex-Edelstahl, tieflochgebohrt"],
                    ["Geschwindigkeit", "bis 2.500 m/min"],
                    ["Siebbreite", "bis 12 m"],
                  ]}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Galerie */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="reveal">
            <Eyebrow>Einblicke</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Saugwalzen im Detail</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              { src: "/images/seitenbilder/saugwalzen2.jpg", alt: "Saugwalze – Detailansicht" },
              { src: "/images/seitenbilder/saugwalzen3.jpg", alt: "Saugwalzenmantel – Tieflochbohrung" },
              { src: "/images/seitenbilder/saugwalzen4.jpg", alt: "Saugwalze – Fertigung bei MWN" },
            ].map((g) => (
              <div key={g.src} className="reveal group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
                <Image src={g.src} alt={g.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
