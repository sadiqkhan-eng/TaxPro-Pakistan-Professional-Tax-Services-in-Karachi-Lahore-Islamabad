import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { ThemeProvider } from "@/lib/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TaxPro Pakistan - Professional Tax Services in Karachi, Lahore & Islamabad",
  description: "Modern tax filing and consultancy platform for Pakistan. Expert income tax, sales tax, and corporate tax services. Trusted by businesses in Karachi, Lahore, and across Pakistan.",
  keywords: "tax services pakistan, income tax karachi, tax consultant lahore, sales tax filing, corporate tax pakistan, tax calculator pakistan",
  openGraph: {
    title: "TaxPro Pakistan - Professional Tax Services",
    description: "Modern tax filing platform for Pakistan. Expert services in Karachi, Lahore & Islamabad.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          {/* <Footer /> */}
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
