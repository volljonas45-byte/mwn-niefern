import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap", weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mwn-niefern.de"),
  title: {
    default: "MWN Niefern Maschinenfabrik | Saugwalzen & Walzentechnologie",
    template: "%s | MWN Niefern Maschinenfabrik",
  },
  description:
    "MWN Niefern Maschinenfabrik – seit 1909 weltweit führender Spezialist für Saugwalzen, Funktionswalzen und Walzenservice für die Papier-, Pappe-, Zellstoff- und Folienindustrie.",
  keywords: ["Saugwalzen", "Walzentechnologie", "Presswalzen", "Walzenservice", "Papierindustrie", "MWN Niefern"],
  openGraph: {
    title: "MWN Niefern Maschinenfabrik | Walzentechnologie",
    description: "Hochleistungs-Saugwalzen und Funktionswalzen „Made by MWN“ – seit über 100 Jahren.",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <RevealObserver />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
