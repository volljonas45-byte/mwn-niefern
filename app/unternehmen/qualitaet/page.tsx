import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, Eyebrow } from "@/components/ui";
import { Shield } from "@/components/icons";

export const metadata: Metadata = { title: "Qualität" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="Qualität"
        breadcrumb={[{ label: "Über uns", href: "/unternehmen" }]}
        intro="Wir messen dem Qualitätsgedanken in allen Bereichen unseres Unternehmens einen extrem hohen Stellenwert bei."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand">
                <Shield width={24} height={24} />
              </span>
              <Eyebrow>Zertifiziert nach DIN EN ISO 9001</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Qualität in jedem Schritt</h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">
                <p>
                  Wir stellen höchste Qualitätsanforderungen gleichermaßen an unsere Beratung und unseren Service
                  wie auch an den Produktionsprozess – vom Wareneingang bis zum weltweiten Versand an unsere Kunden.
                </p>
                <p>
                  Darauf können Sie sich verlassen: Bis heute hat MWN ca. <strong className="text-ink">400 komplette
                  Saugwalzen</strong> und <strong className="text-ink">2.000 Saugwalzenmäntel</strong> weltweit
                  geliefert. Zu unseren Kunden gehören alle namhaften Papierfabriken auf der ganzen Welt.
                </p>
                <p>Gerne lassen wir Ihnen auf Wunsch unsere ausführliche Referenzliste zukommen.</p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/seitenbilder/qualitaet1.jpg" alt="Qualität bei MWN" fill className="object-cover" />
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {[
              ["~400", "komplette Saugwalzen weltweit geliefert"],
              ["2.000", "Saugwalzenmäntel im weltweiten Einsatz"],
              ["ISO 9001", "zertifiziertes Qualitätsmanagement"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-mist p-8 text-center">
                <div className="text-4xl font-bold text-brand">{v}</div>
                <div className="mt-2 text-sm text-muted">{l}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
