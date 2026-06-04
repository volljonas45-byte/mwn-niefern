import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, Eyebrow } from "@/components/ui";
import { Check } from "@/components/icons";

export const metadata: Metadata = { title: "Breitstreckwalzen" };

const ausfuehrungen = [
  "Stahlwalzen mit fixem Bogen – für Feucht- und Trockenbereich",
  "Edelstahlwalzen mit fixem Bogen – für den Nassbereich",
  "Gummimantelwalzen mit fixem Bogen – für Feucht- und Trockenbereich",
  "Stahlwalzen mit variablem Bogen – für Feucht- und Trockenbereich",
  "Gummimantelwalzen mit variablem Bogen – für Feucht- und Trockenbereich",
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Breitstreckwalzen"
        breadcrumb={[{ label: "Walzentechnologie", href: "/walzentechnologie" }]}
        intro="Für faltenfreie Bahnführung – in jeder Ausführung und für jeden Klimabereich."
      />

      {/* Bild + Intro */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="reveal-x relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/seitenbilder/breitstreckwalzen.png" alt="Breitstreckwalze mit Bogen von MWN" fill className="object-cover" />
            </div>
            <div className="reveal">
              <Eyebrow>Faltenfreie Bahnführung</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Bogenwalzen, die jede Bahn glatt halten</h2>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                Breitstreckwalzen führen Papier-, Folien- und Vliesbahnen faltenfrei durch die Maschine. Je nach
                Klimabereich und Anforderung fertigen wir sie in Stahl, Edelstahl oder mit Gummimantel – mit fixem
                oder variablem Bogen.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                <span className="font-semibold text-ink">Stützlagerausführung:</span> Steh- und Flanschlager.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Ausführungen */}
      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <div className="reveal">
            <Eyebrow>Ausführungen</Eyebrow>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Fixer oder variabler Bogen – passend zu Ihrer Maschine</h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {ausfuehrungen.map((a) => (
              <div key={a} className="reveal flex items-start gap-4 rounded-2xl border border-line bg-white p-6">
                <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-brand-50 text-brand">
                  <Check width={18} height={18} />
                </span>
                <p className="text-[15px] font-medium text-ink/80">{a}</p>
              </div>
            ))}
            <div className="reveal flex items-center rounded-2xl bg-ink p-6 text-white">
              <p className="text-[15px]">
                <span className="font-semibold text-brand-200">Stützlagerausführung:</span> Steh- und Flanschlager
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
