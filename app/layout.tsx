import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import SkipLink from "../components/layout/SkipLink";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
    default: "MyOfixina — Almacenamiento, USB y Recuperación de Datos en Windows",
    template: "%s | MyOfixina",
  },
  description:
    "Soluciones técnicas, directas y seguras para problemas de memorias USB, tarjetas SD, discos duros y recuperación de archivos en Windows sin formatear.",
  applicationName: "MyOfixina",
  authors: [{ name: "MyOfixina" }],
  generator: "Next.js",
  keywords: [
    "recuperar archivos",
    "usb no aparece",
    "quitar proteccion contra escritura",
    "tarjeta sd corrupta",
    "recuperar fotos borradas",
    "disco duro no detectado",
    "almacenamiento windows",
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
    title: "MyOfixina — Almacenamiento, USB y Recuperación de Datos en Windows",
    description:
      "Soluciones técnicas, directas y seguras para problemas de memorias USB, tarjetas SD, discos duros y recuperación de archivos en Windows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyOfixina — Almacenamiento, USB y Recuperación de Datos en Windows",
    description:
      "Soluciones directas y seguras para problemas de memorias USB, tarjetas SD y recuperación de archivos en Windows.",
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
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-brand-navy font-body">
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
