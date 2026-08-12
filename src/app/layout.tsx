import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { MobileQuickActions } from "@/components/site/mobile-quick-actions";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Instituto Gomes Basquete",
  description:
    "Projeto sem fins lucrativos com basquete gratuito, acolhimento e atividades para crianças e adolescentes.",
  openGraph: {
    title: "Instituto Gomes Basquete",
    description:
      "Basquete, acolhimento e futuro para crianças e adolescentes dos 8 aos 17 anos.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <div className="flex-1 pb-20 md:pb-0">{children}</div>
        <Footer />
        <MobileQuickActions />
      </body>
    </html>
  );
}
