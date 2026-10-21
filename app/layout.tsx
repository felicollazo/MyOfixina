import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SkipLink from "../components/layout/SkipLink";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#059669",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://myofixina.com"),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/icon.svg",
  },
  title: {
    default: "MyOfixina — Soluciones Prácticas y Claras para tu PC",
    template: "%s | MyOfixina",
  },
  description:
    "Guías paso a paso y explicaciones claras para que tu ordenador funcione mejor: resolver errores de Windows, mejorar juegos, controlar temperaturas y mantener tu equipo sin programas milagro.",
  applicationName: "MyOfixina",
  authors: [{ name: "MyOfixina" }],
  generator: "Next.js",
  keywords: [
    "mejorar rendimiento pc",
    "pc antiguo lento",
    "solucionar errores windows",
    "curvas de ventilador",
    "temperatura procesador",
    "optimizar juegos pc",
    "mantenimiento ordenador",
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
    title: "MyOfixina — Soluciones Prácticas y Claras para tu PC",
    description:
      "Guías técnicas claras y seguras: optimización de PC, resolución de problemas en Windows, ajustes de juegos y mantenimiento sin aplicaciones engañosas.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyOfixina — Soluciones Prácticas y Claras para tu PC",
    description:
      "Guías técnicas paso a paso para resolver problemas y mejorar tu ordenador de forma segura.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#0B1220] text-[#F8FAFC] font-sans selection:bg-emerald-500 selection:text-white">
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
