// Zentrale Inhalte der MWN-Website – aus der alten Seite übernommen & strukturiert.

export const company = {
  name: "MWN Niefern Maschinenfabrik GmbH",
  short: "MWN",
  claim: "Walzentechnologie aus Leidenschaft",
  founded: 1909,
  employees: 95,
  area: 7600,
  street: "Bahnhofstraße 51-53",
  zip: "D-75223",
  city: "Niefern-Öschelbronn",
  country: "Germany",
  phone: "+49 (0) 72 33 / 75-0",
  fax: "+49 (0) 72 33 / 75-11",
  hotline: "+49 (0) 1 71 / 5 48 19 28",
  email: "info@mwn-niefern.de",
  managers: "Andreas Walz, Wolfgang Lindörfer",
  vatId: "DE 170 431 485",
  register: "HRB-Nr. 3569, Amtsgericht Mannheim",
  dpo: "Frau Vera Muchenberger",
};

export const stats = [
  { value: "1909", label: "gegründet" },
  { value: "100+", label: "Jahre Erfahrung" },
  { value: "95", label: "Mitarbeiter" },
  { value: "7.600 m²", label: "Produktionsfläche" },
  { value: "~400", label: "gelieferte Saugwalzen" },
  { value: "2.000", label: "Saugwalzenmäntel weltweit" },
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
};

export const nav: NavItem[] = [
  {
    label: "Walzentechnologie",
    href: "/walzentechnologie",
    children: [
      { label: "Saugwalzen", href: "/walzentechnologie/saugwalzen", desc: "Unser Spezialgebiet – individuell gefertigt" },
      { label: "Presswalzen", href: "/walzentechnologie/presswalzen", desc: "Leistungsstark bis 500 kN/m" },
      { label: "Breitstreckwalzen", href: "/walzentechnologie/breitstreckwalzen", desc: "Fixer & variabler Bogen" },
      { label: "Weitere Walzen", href: "/walzentechnologie/weitere-walzen", desc: "Das zusätzliche Walzenprogramm" },
      { label: "Innovationen im Programm", href: "/walzentechnologie/innovationen", desc: "Water Management, Werkstoffe & mehr" },
    ],
  },
  {
    label: "Service",
    href: "/service",
    children: [
      { label: "Übersicht Service", href: "/service", desc: "Rundum-Service für alle Walzentypen" },
      { label: "Wuchten", href: "/service/wuchten", desc: "Dynamisches Wuchten in 3 Ebenen" },
      { label: "Schleifen", href: "/service/schleifen", desc: "CNC-Walzenschleifen in Präzision" },
    ],
  },
  {
    label: "Unternehmen",
    href: "/unternehmen",
    children: [
      { label: "Über MWN", href: "/unternehmen", desc: "Seit 1909 Spezialist für Walzen" },
      { label: "Produktion", href: "/unternehmen/produktion", desc: "Hochmoderner Maschinenpark" },
      { label: "Qualität", href: "/unternehmen/qualitaet", desc: "Zertifiziert nach DIN EN ISO 9001" },
      { label: "Ansprechpartner", href: "/ansprechpartner", desc: "Ihr Team bei MWN" },
    ],
  },
  { label: "Vertretungen", href: "/vertretungen" },
  { label: "Downloads", href: "/downloads" },
  { label: "Kontakt", href: "/kontakt" },
];

export const products = [
  {
    title: "Saugwalzen",
    href: "/walzentechnologie/saugwalzen",
    image: "/images/seitenbilder/saugwalzen1.jpg",
    text: "Saugwalzen & Saugwalzenmäntel aus erstklassigen Duplex-Edelstählen – für jede Einbausituation individuell gefertigt.",
  },
  {
    title: "Presswalzen",
    href: "/walzentechnologie/presswalzen",
    image: "/images/seitenbilder/presswalzen1.png",
    text: "Leistungsstark bis 500 kN/m, Durchmesser bis 2.000 mm, mit allen Funktionsbezügen und Oberflächenbearbeitungen.",
  },
  {
    title: "Breitstreckwalzen",
    href: "/walzentechnologie/breitstreckwalzen",
    image: "/images/seitenbilder/breitstreckwalzen.png",
    text: "Stahl-, Edelstahl- und Gummimantelwalzen mit fixem oder variablem Bogen für Feucht-, Trocken- und Nassbereich.",
  },
  {
    title: "Weitere Walzen",
    href: "/walzentechnologie/weitere-walzen",
    image: "/images/seitenbilder/walzentechnologie3.jpg",
    text: "Von Brust-, Kühl- und Heizwalzen bis zu Tambouren mit bis zu 3000 m/min – unser zusätzliches Walzenprogramm.",
  },
];

export const whyChoose = [
  {
    title: "Qualität ohne Kompromiss",
    text: "Zertifiziert nach DIN EN ISO 9001. Höchste Anforderungen an Beratung, Service und Produktionsprozess – vom Wareneingang bis zum weltweiten Versand.",
  },
  {
    title: "Internationaler Standard",
    text: "Weltweite Referenzen bei allen namhaften Papierfabriken. Ca. 400 komplette Saugwalzen und 2.000 Saugwalzenmäntel weltweit geliefert.",
  },
  {
    title: "Über 100 Jahre Erfahrung",
    text: "Seit 1909 spezialisiert auf innovative Walzen. Diese Erfahrung ist die Basis für die heutigen Hochleistungs-Saugwalzen „Made by MWN“.",
  },
];

export const team = [
  { name: "Michael Muchenberger", role: "Gesellschafter", img: "/images/ansprechpartner/M_Muchenberger.jpg" },
  { name: "Andreas Walz", role: "geschäftsführender Gesellschafter", img: "/images/ansprechpartner/A_Walz.jpg" },
  { name: "Wolfgang Lindörfer", role: "Geschäftsführung", img: "/images/ansprechpartner/W_Lindoerfer.jpg" },
  { name: "Holger Sold", role: "Prokurist / Vertriebsleitung", img: "/images/ansprechpartner/H_Sold.jpg" },
  { name: "Vera Muchenberger", role: "Prokuristin / kaufmännische Leitung", img: "/images/ansprechpartner/V_Muchenberger.jpg" },
  { name: "Steffen Hlawatsch", role: "Einkaufsleitung", img: "/images/ansprechpartner/S.Hlawatsch.jpg" },
  { name: "Martin Riegsinger", role: "Key Account Manager (Süd)", img: "/images/ansprechpartner/Riegsinger.jpg" },
  { name: "Martina Panter", role: "Leitung Customer Service", img: "/images/ansprechpartner/M_Panter.jpg" },
  { name: "Michael Weber", role: "Leiter Walzenservice", img: "/images/ansprechpartner/M_Weber.jpg" },
  { name: "Sören Schütz", role: "Fertigungsleiter", img: "/images/ansprechpartner/S.Schuetz.jpg" },
  { name: "Andreas Königshaus", role: "Montageleitung", img: "/images/ansprechpartner/A_Koenighaus.jpg" },
];

export type Vertretung = { region: string; company: string; contact?: string; email?: string };

export const vertretungen: Vertretung[] = [
  { region: "Deutschland, Österreich, Schweiz", company: "TRIAD Papierservice GmbH, Bergheim", email: "wolfgang.ziegler@triad-gmbh.de" },
  { region: "Ägypten", company: "NILE Foreign Trade Co., Cairo", email: "sales@nileforeigntrade.com" },
  { region: "Bangladesh", company: "AB Noor Associates", contact: "Mr. U.K. Bhadra, Dhaka", email: "abnoorukb@gmail.com" },
  { region: "Belgien (flämisch), Niederlande", company: "Swart Benelux", contact: "Wim Swart, Diever (NL)", email: "wimswart@euronet.nl" },
  { region: "Chile, Argentinien, Uruguay, Brasilien, Paraguay", company: "Ingenierria Protechnik Ltda.", contact: "Marcelo Arturo Rojo Gonzáles, Santiago", email: "m.rojo@mwn-niefern.de" },
  { region: "China, Hong Kong", company: "Ningbo China Perfection Material Co. Ltd.", contact: "Mr. Zhao Yan, Ningbo", email: "zhaoyan101@vip.sina.com" },
  { region: "Dänemark, Norwegen, Schweden", company: "EIE Maskin AB", contact: "Ola Clavin, Bandhagen (SE)", email: "ola.c@eie.se" },
  { region: "Finnland", company: "Pekka Kinniä, Jyväskylä", email: "pekka.kinnia@gmail.com" },
  { region: "Frankreich, Belgien (wallonisch), Luxemburg", company: "Societé Charles Roux, Saint Germain en Laye", email: "societe.charles.roux@wanadoo.fr" },
  { region: "Griechenland", company: "Dimitrios Mikopoulos, Athens", email: "mikopulo@otenet.gr" },
  { region: "Großbritannien", company: "David E. Pepper, Sheffield", email: "david_pepper@sky.com" },
  { region: "GUS, Indonesien, Polen, Slowakei, Tschechien, Thailand", company: "APA-KANDT GmbH", contact: "A. Wehrle, Hamburg", email: "office@apa-kandt.de" },
  { region: "Indien", company: "Jaykay Enterprise", contact: "Mr. J. Chowdhury, Calcutta", email: "jaykay@ljaykay.com" },
  { region: "Iran", company: "electro tehran impex co. (eltex)", contact: "Mr. George Moskhalis, Tehran", email: "george.moskhalis@eltexco.com" },
  { region: "Israel", company: "P.B.A. Wiesner Ltd.", contact: "Mr. Amos Wiesner, Petach Tikva", email: "a_wiesner@pba.co.il" },
  { region: "Italien", company: "Ing. Federico Barsanti (SchäferRolls GmbH & Co. KG), Renningen", email: "f.barsanti@schaeferrolls.com" },
  { region: "Kanada (BC, Alberta, Saskatchewan)", company: "Sigurdson Process Systems", contact: "Ray Sigurdson, Surrey BC", email: "raysigurdson@shaw.ca" },
  { region: "Kanada (Ontario, Quebec, PEI, NB, NS, NL)", company: "Eco Solutions Paper Technologies Inc.", contact: "Gilles Boulianne, Montréal", email: "gilles.boulianne@coldwatergroup.com" },
  { region: "Kanada, USA, Südamerika", company: "KG Technologies", contact: "Kai Gossweiler, Jacksonville FL", email: "kaigoss@me.com" },
  { region: "Kolumbien, Venezuela, Zentralamerika, Peru, Ecuador", company: "INTECSA", contact: "Wilfredo Gómez Seijas, Maracay (VE)", email: "intecsa.ven@gmail.com" },
  { region: "Korea", company: "Coverstory Co. Ltd.", contact: "Eddie Lee, Sejeong", email: "eddie@coverstory.co.kr" },
  { region: "Mexico", company: "Recubrimientos Alanis S.A. de C.V.", contact: "Arturo & Pilar Alanis, Cuautitlan Izcalli", email: "recubrimientosalanis@prodigy.net.mx" },
  { region: "Portugal", company: "Henrique Dominguez Soc. Unip. Lda., Lisboa", email: "geral@henriquedominguez.com" },
  { region: "Slowenien, Kroatien, Serbien, Mazedonien, Montenegro, Bosnien-H.", company: "SchäferRolls d.o.o.", contact: "Sergej Murnik, Kranj", email: "s.murnik@schaeferrolls.si" },
  { region: "Spanien", company: "Porteca Paper S.L.", contact: "Esteban Portela, Pallejá (Barcelona)", email: "esteban@porteca.es" },
  { region: "Südafrika", company: "H.F.P.D. Sales & Service", contact: "Phil Morrison, Durban", email: "morr@iafrica.com" },
  { region: "Ungarn", company: "papIRconsult Bt.", contact: "Gabor Repei, Budapest", email: "papirconsult.bt@chello.hu" },
];
