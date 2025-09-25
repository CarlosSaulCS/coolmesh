import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const locales = ['es', 'en'] as const;
type Locale = typeof locales[number];

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isSpanish = locale === 'es';
  
  return {
    title: isSpanish ? "CoolMesh — Enfriador de ventana solar" : "CoolMesh — Solar Window Cooler",
    description: isSpanish 
      ? "CoolMesh: enfriador evaporativo de ventana asistido por energía solar. Ideal para climas secos/mixtos. Sustentable y eficiente."
      : "CoolMesh: Solar-powered evaporative window cooler. Ideal for dry/mixed climates. Sustainable and efficient cooling technology.",
    keywords: isSpanish 
      ? ["enfriador solar", "ventana", "evaporativo", "sustentable", "ahorro energía", "climatización"]
      : ["solar cooler", "window", "evaporative", "sustainable", "energy saving", "climate control"],
    authors: [{ name: "CoolMesh" }],
    creator: "CoolMesh",
    publisher: "CoolMesh",
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: isSpanish ? "CoolMesh — Enfriador de ventana solar" : "CoolMesh — Solar Window Cooler",
      description: isSpanish 
        ? "Enfriador evaporativo solar para ventanas. Tecnología sustentable para el hogar."
        : "Solar evaporative window cooler. Sustainable technology for your home.",
      type: "website",
      locale: isSpanish ? "es_ES" : "en_US",
      siteName: "CoolMesh",
    },
    twitter: {
      card: "summary_large_image",
      title: isSpanish ? "CoolMesh — Enfriador de ventana solar" : "CoolMesh — Solar Window Cooler",
      description: isSpanish 
        ? "Tecnología sustentable de enfriamiento para el hogar"
        : "Sustainable cooling technology for your home",
    },
    alternates: {
      canonical: `https://coolmesh.mx${locale === 'es' ? '' : '/en'}`,
      languages: {
        'es': 'https://coolmesh.mx',
        'en': 'https://coolmesh.mx/en',
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as Locale)) notFound();

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased text-gray-900 bg-white`}>
        <NextIntlClientProvider messages={messages}>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}