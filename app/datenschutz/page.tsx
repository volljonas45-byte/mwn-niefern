import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Container } from "@/components/ui";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutz" };

export default function Page() {
  return (
    <>
      <PageHeader title="Datenschutzerklärung" />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10 text-[15px] leading-relaxed text-muted">
            <p className="rounded-2xl bg-mist p-5 text-sm">
              Hinweis: Dies ist ein Platzhalter-Datenschutztext für die Demo. Vor Veröffentlichung sollte eine
              rechtssichere, auf MWN abgestimmte Datenschutzerklärung (inkl. eingesetzter Dienste, Hosting, Karten,
              Formular-Verarbeitung) durch eine fachkundige Stelle erstellt werden.
            </p>

            <Block title="1. Verantwortlicher">
              <p>{company.name}<br />{company.street}, {company.zip} {company.city}</p>
              <p>E-Mail: {company.email} · Telefon: {company.phone}</p>
              <p>Datenschutzbeauftragte: {company.dpo}</p>
            </Block>

            <Block title="2. Erhebung und Verarbeitung personenbezogener Daten">
              <p>
                Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung einer funktionsfähigen
                Website sowie unserer Inhalte und Leistungen erforderlich ist. Beim Aufruf der Website werden
                technisch notwendige Daten (z. B. IP-Adresse, Datum/Uhrzeit, abgerufene Seite) verarbeitet.
              </p>
            </Block>

            <Block title="3. Kontaktformular">
              <p>
                Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben zwecks
                Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
              </p>
            </Block>

            <Block title="4. Ihre Rechte">
              <p>
                Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
                Datenübertragbarkeit und Widerspruch. Zudem besteht ein Beschwerderecht bei einer
                Datenschutz-Aufsichtsbehörde.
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
