import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import ImageText from "@/components/ImageText";
import { Container, Eyebrow, SpecTable } from "@/components/ui";

export const metadata: Metadata = { title: "Schleifen" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="Schleifen"
        breadcrumb={[{ label: "Service", href: "/service" }]}
        intro="Bei uns selbstverständlich: Walzen in geschliffener Qualität – sämtliche Funktionswalzen, von der S-Walze bis zum Trockenzylinder."
      />

      <ImageText
        eyebrow="CNC-Walzenschleifen"
        title="Höchste Präzision auf der CNC-Schleifmaschine"
        image="/images/seitenbilder/schleifen1.png"
        imageAlt="CNC-Walzenschleifen bei MWN"
      >
        <p>
          Wir schleifen sämtliche Funktionswalzen: S-Walzen / Multi-HV-Walzen, Kühlwalzen und Trockenzylinder.
        </p>
        <p>
          Unsere CNC-gesteuerte Walzenschleifmaschine mit integriertem Walzeninspektionssystem ermöglicht das
          Schleifen von positiven und negativen Kurven. Rundlauf und Formabweichungen werden vor und nach dem
          Schleifen automatisch protokolliert.
        </p>
      </ImageText>

      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl">
            <Eyebrow>Dimensionen</Eyebrow>
            <h2 className="mt-4 mb-8 text-3xl font-bold sm:text-4xl">Technische Daten</h2>
            <SpecTable
              rows={[
                ["Durchmesser", "bis 2.000 mm"],
                ["Bahnlänge", "bis 12.000 mm"],
                ["Gewicht", "max. 50 to"],
                ["Steuerung", "CNC mit Walzeninspektionssystem"],
              ]}
            />
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
