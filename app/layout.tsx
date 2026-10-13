import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SkipLink from "../components/layout/SkipLink";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B2038",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://myofixina.com"),
  title: {
    default: "MyOfixina — Taller Digital de Optimización de PC y Hardware",
    template: "%s | MyOfixina",
  },
  description:
    "Guías quirúrgicas de hardware, estabilidad de frametimes, diagnóstico de cuellos de botella y afinado de Windows basadas en telemetría real y pruebas de laboratorio.",
  applicationName: "MyOfixina",
  authors: [{ name: "MyOfixina" }],
  generator: "Next.js",
  keywords: [
    "optimizar pc",
    "undervolting gpu",
    "curvas de ventilador",
    "reducir latencia dpc",
    "mejorar frametimes",
    "hardware pc",
    "diagnostico rendimiento windows",
  ],
  creator: "MyOfixina",
  publisher: "MyOfixina",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://myofixina.com",
    siteName: "MyOfixina",
    title: "MyOfixina — Taller Digital de Optimización de PC y Hardware",
    description:
      "Guías técnicas sin bloatware: optimización de GPU, CPU, latencias y sistemas operativos con telemetría verificada.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyOfixina — Taller Digital de Optimización de PC y Hardware",
    description:
      "Guías técnicas y diagnóstico de hardware sin software milagroso ni bloatware.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-on-surface font-sans selection:bg-secondary-container selection:text-on-secondary-container">
        <SkipLink />
        <Header />
        <main id="main-content" className="flex-1 w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
