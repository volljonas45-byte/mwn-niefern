import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Container, Eyebrow } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";
import { company } from "@/lib/site";
import { Phone, Mail, MapPin, Clock } from "@/components/icons";

export const metadata: Metadata = { title: "Kontakt" };

export default function Page() {
  return (
    <>
      <PageHeader title="Kontakt" intro="Wir freuen uns über Ihre Kontaktaufnahme – schreiben Sie uns oder rufen Sie direkt an." />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Eyebrow>So erreichen Sie uns</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{company.name}</h2>

              <div className="mt-8 space-y-5">
                <ContactRow icon={MapPin} title="Adresse">
                  {company.street}<br />
                  {company.zip} {company.city}, {company.country}
                </ContactRow>
                <ContactRow icon={Phone} title="Telefon / Fax">
                  <a href={`tel:${company.phone}`} className="hover:text-brand">{company.phone}</a><br />
                  Fax: {company.fax}
                </ContactRow>
                <ContactRow icon={Clock} title="24-Stunden-Telefon">
                  <a href={`tel:${company.hotline}`} className="hover:text-brand">{company.hotline}</a>
                </ContactRow>
                <ContactRow icon={Mail} title="E-Mail">
                  <a href={`mailto:${company.email}`} className="hover:text-brand">{company.email}</a>
                </ContactRow>
              </div>

              <div className="mt-8 rounded-2xl bg-mist p-5 text-sm text-muted">
                <span className="font-semibold text-ink">Geschäftsführer:</span> {company.managers}
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                <MapEmbed className="h-64 w-full" />
              </div>
            </div>

            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  title,
  children,
}: {
  icon: (p: { width?: number; height?: number }) => React.ReactElement;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand">
        <Icon width={20} height={20} />
      </span>
      <div>
        <div className="text-sm font-semibold text-ink">{title}</div>
        <div className="mt-1 text-sm leading-relaxed text-muted">{children}</div>
      </div>
    </div>
  );
}
