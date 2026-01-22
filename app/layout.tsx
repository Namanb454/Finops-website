import type { Metadata } from "next";
import { Inter, Playfair_Display, Roboto } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quper | Automated FinOps Platform",
  description: "Intelligent cloud financial operations with AI precision. Automate cost optimization, gain real-time visibility, and maximize your cloud ROI.",
  keywords: ["FinOps", "Cloud Cost Optimization", "Cloud Financial Operations", "AI", "Cost Management"],
  openGraph: {
    title: "Quper | Automated FinOps Platform",
    description: "Intelligent cloud financial operations with AI precision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} ${roboto.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
