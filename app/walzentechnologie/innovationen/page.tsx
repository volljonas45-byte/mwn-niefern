import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container, Eyebrow } from "@/components/ui";
import { Droplet, Layers, Cog } from "@/components/icons";

export const metadata: Metadata = { title: "Innovationen im Programm" };

const innovationen = [
  {
    icon: Droplet,
    title: "Modular Water Management",
    text: "Intelligente Lösungen in- und außerhalb der Saugwalze: Schabersysteme zur Entwässerung und Reinigung der Oberfläche, Wasserwannen zur gezielten Wasserabführung und Vermeidung von Rückbefeuchtung sowie innen- und außenliegende Reinigungsspritzrohre – fest oder oszillierend – für konstantes Betriebsverhalten.",
    img: "/images/seitenbilder/innovationen1.jpg",
  },
  {
    icon: Layers,
    title: "Oberflächendesign",
    text: "MWN bietet maßgeschneiderte Lösungen für Saugwalzenmäntel und Funktionswalzen. Mit verschieden gestalteten Oberflächen sind völlig neue Wege möglich – einsetzbar in allen Werkstoffen, ob Metall, Gummi oder Polyurethan.",
    img: "/images/seitenbilder/innovationen2.jpg",
  },
  {
    icon: Cog,
    title: "Werkstoffe",
    text: "Modernste Werkstoffe im Einsatz: glasfaserverstärkte Kunststoffe für Dichtleistenführungen, kohlefaserverstärkte Kunststoffe für extreme Anforderungen sowie korrosions- und verschleißfeste Oberflächenbeschichtungen aus Polymerwerkstoffen mit und ohne Wolframcarbid.",
    img: "/images/seitenbilder/innovationen3.jpg",
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Innovationen im Programm"
        breadcrumb={[{ label: "Walzentechnologie", href: "/walzentechnologie" }]}
        intro="Mit modernster Technik und neuen Werkstoffen eröffnen wir völlig neue Wege in der Walzentechnologie."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="space-y-16">
            {innovationen.map((it, i) => {
              const Icon = it.icon;
              return (
                <div key={it.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card ${i % 2 ? "lg:order-2" : ""}`}>
                    <Image src={it.img} alt={it.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div className={i % 2 ? "lg:order-1" : ""}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand">
                      <Icon width={24} height={24} />
                    </span>
                    {i === 0 && <Eyebrow>Innovation im Programm</Eyebrow>}
                    <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{it.title}</h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">{it.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
