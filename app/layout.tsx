import type { Metadata } from "next";
import { Anton, Great_Vibes, Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const script = Great_Vibes({ variable: "--font-script", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Anaís Urbano · Punta y Tacón 👠",
  description:
    "Creadora de contenido venezolana. Portafolio de publicidades, series, shows y contacto para marcas y colaboraciones.",
  openGraph: {
    title: "Anaís Urbano · Punta y Tacón 👠",
    description: "Siempre brillando, nunca llorando. Publicidad, colaboraciones y shows.",
    images: ["/fotos/entrevista-anna-vaccarella.jpg"],
    locale: "es_VE",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${anton.variable} ${script.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
