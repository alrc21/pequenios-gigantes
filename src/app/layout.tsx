import type { Metadata } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pequeniosgigantes.es"),
  title: {
    default: "Pequeños Gigantes · Escuela Infantil Bilingüe en Valencia",
    template: "%s · Pequeños Gigantes",
  },
  description:
    "Escuela infantil privada bilingüe en Valencia para niños y niñas de 0 a 6 años. Acompañamos sus primeros aprendizajes desde el respeto, la curiosidad y la diversidad.",
  keywords: [
    "escuela infantil Valencia",
    "guardería bilingüe Valencia",
    "educación infantil 0-6 años",
    "Quatre Carreres",
    "Pequeños Gigantes",
  ],
  openGraph: {
    title: "Pequeños Gigantes · Escuela Infantil Bilingüe",
    description:
      "We play, we learn, we grow. Educación infantil bilingüe 0-6 años en Valencia.",
    type: "website",
    locale: "es_ES",
    images: ["/images/optimized/hero-1600.webp"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${fraunces.variable} ${interTight.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
