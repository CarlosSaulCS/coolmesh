import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "CoolMesh — Enfriador de ventana solar",
  description:
    "CoolMesh: enfriador evaporativo de ventana asistido por energía solar. Ideal para climas secos/mixtos. Sustentable y eficiente.",
  keywords: ["enfriador solar", "ventana", "evaporativo", "sustentable", "ahorro energía"],
  authors: [{ name: "CoolMesh" }],
  creator: "CoolMesh",
  publisher: "CoolMesh",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "CoolMesh — Enfriador de ventana solar",
    description: "Enfriador evaporativo solar para ventanas. Tecnología sustentable para el hogar.",
    type: "website",
    locale: "es_ES",
    siteName: "CoolMesh",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoolMesh — Enfriador de ventana solar",
    description: "Tecnología sustentable de enfriamiento para el hogar",
  },
  alternates: {
    canonical: "https://coolmesh.mx",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased text-gray-900 bg-white`}>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
