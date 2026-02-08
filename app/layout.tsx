import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";

import "./globals.css";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "TPISCINAS - Manutencao Profissional de Piscinas",
  description:
    "Servicos profissionais de manutencao, limpeza e tratamento quimico de piscinas. Transformamos sua piscina com qualidade e excelencia.",
  keywords:
    "piscinas, manutencao, limpeza, tratamento quimico, TPISCINAS",
};

export const viewport: Viewport = {
  themeColor: "#1a8fc4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
