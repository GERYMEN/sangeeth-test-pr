import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MainLayout } from "@/components/layout/main-layout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LivinCraft Interior - Premium Modular Furniture",
  description: "Transform your space with our premium collection of modular furniture including TV units, wardrobes, kitchen modules, and more.",
  keywords: "modular furniture, interior design, TV units, wardrobes, kitchen modules, home furniture",
  authors: [{ name: "LivinCraft Interior" }],
  openGraph: {
    title: "LivinCraft Interior - Premium Modular Furniture",
    description: "Transform your space with our premium collection of modular furniture",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <MainLayout>
          {children}
        </MainLayout>
      </body>
    </html>
  );
}
