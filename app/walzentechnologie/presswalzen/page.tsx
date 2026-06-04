import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, Eyebrow, FeatureBullet, SpecTable } from "@/components/ui";

export const metadata: Metadata = { title: "Presswalzen" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="Presswalzen"
        breadcrumb={[{ label: "Walzentechnologie", href: "/walzentechnologie" }]}
        intro="Buchstäblich leistungsstark – unsere Presswalzen für höchste Liniendrücke."
      />

      {/* Bild + Leistung */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="reveal-x relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/seitenbilder/presswalzen1.png" alt="Presswalze von MWN" fill className="object-cover" />
            </div>
            <div className="reveal">
              <Eyebrow>Leistung & Bezüge</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Höchste Liniendrücke, alle Funktionsbezüge</h2>
              <ul className="mt-8 space-y-3">
                <FeatureBullet>Bis 500 kN/m Liniendruck</FeatureBullet>
                <FeatureBullet>Alle Funktionsbezüge – einschließlich Rillung und Blindbohrungen bis max. 80 Tonnen</FeatureBullet>
                <FeatureBullet>Alle Oberflächenbearbeitungen (Rillung, Flex-Groove)</FeatureBullet>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Technische Daten + Bild im Einsatz */}
      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Technische Daten</h3>
              <div className="mt-4">
                <SpecTable
                  rows={[
                    ["Liniendruck", "bis 500 kN/m"],
                    ["Durchmesser", "bis 2.000 mm"],
                    ["Schenkellänge", "bis 12.000 mm"],
                    ["Bezüge / Bohrungen", "bis max. 80 Tonnen"],
                    ["Oberflächen", "Rillung, Flex-Groove"],
                  ]}
                />
              </div>
            </div>
            <div className="reveal-x relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card lg:order-first">
              <Image src="/images/seitenbilder/presswalzen2.png" alt="Presswalzen im Maschineneinsatz" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
