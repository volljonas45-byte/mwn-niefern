import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container } from "@/components/ui";
import { team, company } from "@/lib/site";
import { Mail, Phone } from "@/components/icons";

export const metadata: Metadata = { title: "Ansprechpartner" };

export default function Page() {
  const tel = company.phone.replace(/[^\d+]/g, "");
  return (
    <>
      <PageHeader
        title="Ansprechpartner"
        intro="Hervorragende Lösungen werden durch motivierte Menschen möglich. Lernen Sie das Team kennen, das bei MWN für Sie da ist."
      />

      <section className="py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {team.map((m, i) => (
              <div
                key={m.name}
                className={`reveal reveal-d${(i % 4) + 1} group overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                  <Image
                    src={m.img}
                    alt={m.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover object-top grayscale-[0.2] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-ink">{m.name}</h3>
                  <p className="mt-1 text-sm text-brand">{m.role}</p>
                  <div className="mt-4 flex gap-2">
                    <a
                      href={`tel:${tel}`}
                      aria-label={`${m.name} anrufen`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-mist text-brand transition-colors hover:bg-brand hover:text-white"
                    >
                      <Phone width={16} height={16} />
                    </a>
                    <a
                      href={`mailto:${company.email}?subject=${encodeURIComponent("Anfrage an " + m.name)}`}
                      aria-label={`${m.name} eine E-Mail schreiben`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-mist text-brand transition-colors hover:bg-brand hover:text-white"
                    >
                      <Mail width={16} height={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs text-muted">
            Telefon und E-Mail führen aktuell zur zentralen Erreichbarkeit ({company.phone} ·{" "}
            {company.email}). Direktwahlen können wir jederzeit ergänzen.
          </p>
        </Container>
      </section>

      <CTA />
    </>
  );
}
