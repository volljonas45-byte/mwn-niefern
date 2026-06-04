import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, FeatureBullet } from "@/components/ui";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = { title: "Service" };

const services = [
  {
    num: "01",
    label: "Wuchten",
    title: "Dynamisches Wuchten in neuer Qualität",
    img: "/images/seitenbilder/wuchten1.jpg",
    href: "/service/wuchten",
    intro:
      "Die Beseitigung dynamischer Unwucht ist immer dann notwendig, wenn schlanke, walzenförmige Rotoren dauerhaft in Betrieb sind. Mit hochsensibler Spezialmesstechnik werden wir dieser Aufgabe in höchster Präzision gerecht.",
    bullets: [
      "Wuchten im Betriebszustand – ohne Demontage der Walze/Welle",
      "Dynamisches Wuchten in 3 Ebenen, rechnergestützt",
      "Restunwucht & Wuchtgüte nach DIN ISO 1940",
    ],
  },
  {
    num: "02",
    label: "Schleifen",
    title: "CNC-Schleifen sämtlicher Funktionswalzen",
    img: "/images/seitenbilder/schleifen1.png",
    href: "/service/schleifen",
    intro:
      "Walzen in geschliffener Qualität sind bei uns selbstverständlich: S-Walzen / Multi-HV-Walzen, Kühlwalzen und Trockenzylinder. Unsere CNC-Walzenschleifmaschine mit integriertem Inspektionssystem schleift positive und negative Kurven.",
    bullets: [
      "Durchmesser bis 2.000 mm, Länge bis 12.000 mm, bis 50 to",
      "Integriertes Walzeninspektionssystem",
      "Automatisches Protokoll von Rundlauf & Formabweichung",
    ],
  },
  {
    num: "03",
    label: "Wartung & Umbau",
    title: "Rundum-Service & Wartungsverträge",
    img: "/images/seitenbilder/service1.png",
    href: "/kontakt",
    intro:
      "Unser Walzenserviceprogramm umfasst Tests, Grundwartungen und Konstruktionsänderungen bei allen Walzentypen sowie alle Walzenbezüge. Maßgeschneiderte Wartungsverträge garantieren schnelle, fachgerechte Wartung.",
    bullets: [
      "Tests, Grundwartung & Modernisierung aller Walzentypen",
      "Beschichtungen, Montageüberwachung & Schulung",
      "Schneller Kundendienst für schnellste Verfügbarkeit",
    ],
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Service"
        intro="Bei uns dreht sich alles um Walzen. Unser Serviceprogramm umfasst alle Leistungen rund um Wartung, Wuchten, Schleifen und Modernisierung – für alle Walzentypen, weltweit."
      />

      <section className="py-24">
        <Container>
          <div className="space-y-24">
            {services.map((s, i) => (
              <div key={s.num} className="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                    <Image src={s.img} alt={s.label} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                    <span className="absolute bottom-5 left-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                      {s.label}
                    </span>
                  </div>
                  <span className="absolute -left-2 -top-6 text-7xl font-extrabold text-brand/10 lg:text-8xl">{s.num}</span>
                </div>

                <div className={i % 2 ? "lg:order-1" : ""}>
                  <span className="label">{s.num} — {s.label}</span>
                  <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">{s.title}</h2>
                  <p className="mt-5 text-[15px] leading-relaxed text-muted">{s.intro}</p>
                  <ul className="mt-7 space-y-3">
                    {s.bullets.map((b) => (
                      <FeatureBullet key={b}>{b}</FeatureBullet>
                    ))}
                  </ul>
                  <Link href={s.href} className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    {s.href === "/kontakt" ? "Service anfragen" : "Mehr erfahren"}
                    <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
