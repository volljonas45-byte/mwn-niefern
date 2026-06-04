import Link from "next/link";
import Image from "next/image";
import { company } from "@/lib/site";
import { Phone, Mail, MapPin, Clock } from "./icons";

const productLinks = [
  { label: "Saugwalzen", href: "/walzentechnologie/saugwalzen" },
  { label: "Presswalzen", href: "/walzentechnologie/presswalzen" },
  { label: "Breitstreckwalzen", href: "/walzentechnologie/breitstreckwalzen" },
  { label: "Weitere Walzen", href: "/walzentechnologie/weitere-walzen" },
  { label: "Innovationen", href: "/walzentechnologie/innovationen" },
];
const serviceLinks = [
  { label: "Service-Übersicht", href: "/service" },
  { label: "Wuchten", href: "/service/wuchten" },
  { label: "Schleifen", href: "/service/schleifen" },
  { label: "Produktion", href: "/unternehmen/produktion" },
  { label: "Qualität", href: "/unternehmen/qualitaet" },
];
const companyLinks = [
  { label: "Über MWN", href: "/unternehmen" },
  { label: "Ansprechpartner", href: "/ansprechpartner" },
  { label: "Internationale Vertretungen", href: "/vertretungen" },
  { label: "Downloads", href: "/downloads" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-flex rounded-xl bg-white px-3 py-2">
              <Image src="/images/img/logo.jpg" alt="MWN Maschinenfabrik" width={140} height={50} className="h-9 w-auto" />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Seit {company.founded} einer der weltweit führenden Spezialisten für Saugwalzen und Funktionswalzen
              der Papier-, Pappe-, Zellstoff- und Folienindustrie.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <a href={`tel:${company.phone}`} className="flex items-center gap-3 hover:text-white">
                <Phone width={16} height={16} className="text-brand-400" /> {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail width={16} height={16} className="text-brand-400" /> {company.email}
              </a>
              <p className="flex items-center gap-3">
                <Clock width={16} height={16} className="text-brand-400" /> 24-h-Service: {company.hotline}
              </p>
              <p className="flex items-start gap-3">
                <MapPin width={16} height={16} className="mt-0.5 text-brand-400" />
                <span>
                  {company.street}, {company.zip} {company.city}
                </span>
              </p>
            </div>
          </div>

          <FooterCol title="Produkte" links={productLinks} />
          <FooterCol title="Service" links={serviceLinks} />
          <FooterCol title="Unternehmen" links={companyLinks} />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {company.name}. Alle Rechte vorbehalten.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/impressum" className="hover:text-white">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-white">Datenschutz</Link>
            <Link href="/kontakt" className="hover:text-white">Kontakt</Link>
            <a
              href="https://jragencyservices.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white"
            >
              Realisierung: JR Agency Services
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-white">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/60 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
