import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Container } from "@/components/ui";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Impressum" };

export default function Page() {
  return (
    <>
      <PageHeader title="Impressum" />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10 text-[15px] leading-relaxed text-muted">
            <Block title="Angaben gemäß § 5 TMG">
              <p className="font-semibold text-ink">{company.name}</p>
              <p>{company.street}<br />{company.zip} {company.city}, {company.country}</p>
              <p className="mt-3">
                Telefon: {company.phone}<br />
                Telefax: {company.fax}<br />
                24-Stunden-Telefon: {company.hotline}<br />
                E-Mail: <a href={`mailto:${company.email}`} className="text-brand hover:underline">{company.email}</a>
              </p>
            </Block>

            <Block title="Registereintrag & Steuer">
              <p>Handelsregister: {company.register}</p>
              <p>USt-IdNr.: {company.vatId}</p>
              <p>Geschäftsform: Gesellschaft mit beschränkter Haftung (GmbH)</p>
            </Block>

            <Block title="Vertretungsberechtigt">
              <p>Geschäftsführer: {company.managers}</p>
              <p>Inhaltlich verantwortlich: {company.managers}</p>
              <p>Datenschutzbeauftragte: {company.dpo}</p>
            </Block>

            <Block title="Haftung für Inhalte">
              <p>
                Die {company.name} ist um Richtigkeit und Aktualität der auf dieser Internetpräsenz bereitgestellten
                Informationen bemüht. Trotzdem können Fehler und Unklarheiten nicht vollständig ausgeschlossen
                werden. Es wird daher keine Gewähr für Aktualität, Richtigkeit, Vollständigkeit oder Qualität der
                bereitgestellten Informationen übernommen. Haftungsansprüche, die sich auf Schäden materieller oder
                immaterieller Art beziehen, sind grundsätzlich ausgeschlossen, sofern kein nachweislich
                vorsätzliches oder grob fahrlässiges Verschulden vorliegt.
              </p>
            </Block>

            <Block title="Haftung für Links">
              <p>
                Für „fremde Inhalte“, die durch direkte oder indirekte Verknüpfungen (Links) zu anderen Anbietern
                bereitgehalten werden, wird keine Verantwortung übernommen. Auf deren Gestaltung und Inhalte besteht
                kein Einfluss. Von rechtswidrigen oder anstößigen Inhalten verknüpfter Seiten distanziert sich die
                {" "}{company.name} ausdrücklich.
              </p>
            </Block>

            <Block title="Urheberrecht">
              <p>
                Das Layout der Homepage, die verwendeten Grafiken sowie die sonstigen Inhalte sind urheberrechtlich
                geschütztes Eigentum der {company.name} und dürfen nicht ohne Erlaubnis kopiert oder
                heruntergeladen werden. Bildquellen: MWN Niefern, 123RF Limited.
              </p>
            </Block>
          </div>
        </Container>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 text-xl font-bold text-ink">{title}</h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
