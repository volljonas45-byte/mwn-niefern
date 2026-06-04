import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, Eyebrow, FeatureBullet } from "@/components/ui";
import Image from "next/image";

export const metadata: Metadata = { title: "Wuchten" };

const vorteile = [
  "Wuchten im Betriebszustand – keine Kosten durch Demontage der Walze/Welle",
  "Hohe Präzision und optimales Wuchtergebnis durch hochsensible Spezialmesstechnik",
  "Rechnergestütztes Wuchtverfahren",
  "Dynamisches Wuchten in 3 Ebenen",
  "Übersichtliche Dokumentation des Wuchtvorgangs",
  "Bestimmung von Restunwucht und Wuchtgüte nach DIN ISO 1940",
  "Bestimmung der halbkritischen und kritischen Drehzahl",
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Wuchten"
        breadcrumb={[{ label: "Service", href: "/service" }]}
        intro="Die Erfahrung einer neuen Wuchtqualität – mit unserem Spezialservice werden wir dieser Aufgabe in höchster Präzision gerecht."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/seitenbilder/produktion2.png" alt="Dynamisches Wuchten bei MWN" fill className="object-cover" />
            </div>
            <div>
              <Eyebrow>Walzen-Wuchtservice</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Was Ihnen unser Wuchtservice bringt</h2>
              <p className="mt-5 text-muted">
                Die Beseitigung oder Verringerung der dynamischen Unwucht ist immer dann notwendig, wenn schlanke,
                walzenförmige Rotoren dauerhaft in Betrieb sind.
              </p>
              <ul className="mt-8 space-y-3">
                {vorteile.map((v) => (
                  <FeatureBullet key={v}>{v}</FeatureBullet>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
