import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, Eyebrow } from "@/components/ui";
import { vertretungen } from "@/lib/site";
import { Mail, Globe } from "@/components/icons";

export const metadata: Metadata = { title: "Internationale Vertretungen" };

export default function Page() {
  return (
    <>
      <PageHeader
        title="Internationale Vertretungen"
        intro="Papier gibt es überall – MWN natürlich auch. Sie finden uns auf den wichtigsten Märkten der Welt."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-10 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand">
              <Globe width={24} height={24} />
            </span>
            <div>
              <Eyebrow>Weltweit für Sie da</Eyebrow>
              <p className="mt-1 text-sm text-muted">{vertretungen.length} Vertretungen auf allen Kontinenten</p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {vertretungen.map((v) => (
              <div key={v.region} className="flex flex-col rounded-2xl border border-line bg-white p-6">
                <h3 className="text-sm font-bold uppercase tracking-wide text-brand">{v.region}</h3>
                <p className="mt-3 flex-1 text-sm font-medium text-ink">{v.company}</p>
                {v.contact && <p className="mt-1 text-sm text-muted">{v.contact}</p>}
                {v.email && (
                  <a href={`mailto:${v.email}`} className="mt-3 inline-flex items-center gap-2 text-sm text-brand hover:underline">
                    <Mail width={14} height={14} /> {v.email}
                  </a>
                )}
              </div>
            ))}
          </div>

          <p className="mt-10 rounded-2xl bg-mist p-6 text-sm text-muted">
            Hinweis: Die Vertretungsliste entspricht dem Stand der bisherigen Website. Bitte vor Veröffentlichung
            auf Aktualität prüfen.
          </p>
        </Container>
      </section>

      <CTA />
    </>
  );
}
