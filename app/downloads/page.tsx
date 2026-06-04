import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CTA from "@/components/CTA";
import { Container } from "@/components/ui";
import { Download } from "@/components/icons";

export const metadata: Metadata = { title: "Downloads" };

const downloads = [
  { title: "Imagebroschüre", desc: "Maßgeschneiderte Premium-Lösungen von MWN", size: "PDF", img: "/images/downloads/massgeschneiderte_loesungen.jpg" },
  { title: "Zertifikat DIN EN ISO 9001", desc: "Unsere aktuelle Qualitätszertifizierung", size: "PDF · 88 KB", img: "/images/seitenbilder/qualitaet2.jpg" },
  { title: "Anfahrtsskizze", desc: "So finden Sie zu uns nach Niefern-Öschelbronn", size: "PDF · 70 KB", img: "/images/seitenbilder/home1.png" },
];

export default function Page() {
  return (
    <>
      <PageHeader title="Downloads" intro="Broschüren, Zertifikate und Informationen rund um MWN zum Herunterladen." />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {downloads.map((d) => (
              <div key={d.title} className="group overflow-hidden rounded-2xl border border-line bg-white transition-all hover:shadow-card">
                <div className="relative aspect-[3/2] overflow-hidden bg-mist">
                  <Image src={d.img} alt={d.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand">{d.size}</span>
                  <h3 className="mt-1.5 text-lg font-semibold text-ink">{d.title}</h3>
                  <p className="mt-1 text-sm text-muted">{d.desc}</p>
                  <a href="#" className="btn-ghost mt-5 w-full">
                    <Download width={16} height={16} /> Herunterladen
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 rounded-2xl bg-mist p-6 text-sm text-muted">
            Hinweis: Die Download-Dateien (PDFs) werden noch eingebunden. Bitte finale Broschüre, Zertifikat und
            Anfahrtsskizze bereitstellen.
          </p>
        </Container>
      </section>

      <CTA />
    </>
  );
}
