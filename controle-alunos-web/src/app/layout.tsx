import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EduGestão",
  description: "Sistema de Gerenciamento Acadêmico",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
  lang="pt-BR"
  className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
>
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}