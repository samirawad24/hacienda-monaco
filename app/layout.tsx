import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://haciendamonaco.com"),
  title: "Hacienda Mónaco | Naturaleza y Eventos en el Eje Cafetero",
  description:
    "Hacienda centenaria a 10 km de Pereira: alojamiento, pasadía, avistamiento de aves, bodas, eventos y Museo del Café. Reserva por WhatsApp.",
  keywords: [
    "Hacienda Mónaco",
    "finca Pereira",
    "Eje Cafetero",
    "alojamiento rural Risaralda",
    "pasadía Pereira",
    "bodas campestres",
    "avistamiento de aves Colombia",
    "Museo del Café",
  ],
  openGraph: {
    title: "Hacienda Mónaco | Naturaleza y Eventos en el Eje Cafetero",
    description:
      "Una hacienda centenaria entre guaduales, aves y café, a 10 km de Pereira. Ven por un día o quédate toda la semana.",
    images: ["/images/hero/vista-monaco.webp"],
    locale: "es_CO",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: "Hacienda Mónaco",
  description:
    "Hacienda centenaria en el Eje Cafetero colombiano: alojamiento, pasadía, avistamiento de aves, eventos y Museo del Café.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pereira",
    addressRegion: "Risaralda",
    addressCountry: "CO",
  },
  image: "/images/hero/vista-monaco.webp",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Piscina" },
    { "@type": "LocationFeatureSpecification", name: "Museo del Café" },
    { "@type": "LocationFeatureSpecification", name: "Avistamiento de aves" },
    { "@type": "LocationFeatureSpecification", name: "Salón de eventos" },
  ],
  sameAs: [
    "https://www.facebook.com/haciendamonacopereira/",
    "https://www.instagram.com/_haciendamonaco",
    "https://www.youtube.com/@Monaco_pereira",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
