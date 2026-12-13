import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "NexGen Consultants Hyderabad | Top Study Abroad & Australia Education Consultants",
    template: "%s | NexGen Consultants Hyderabad",
  },
  description:
    "NexGen Education & Migration Consultants in Ameerpet, Hyderabad. Top overseas education consultancy for Australia, UK, USA, Canada & Germany with 98% visa success, SOP/LOR support, scholarships & IELTS/PTE coaching.",
  keywords: [
    "top study abroad consultants in Hyderabad",
    "best overseas education consultants in Hyderabad",
    "Australia education consultants Hyderabad",
    "study abroad consultants Ameerpet Hyderabad",
    "UK study consultants in Hyderabad",
    "MS in USA consultants Hyderabad",
    "IELTS coaching Hyderabad",
  ],
  openGraph: {
    title: "NexGen Education & Migration Consultants | Hyderabad",
    description:
      "Your Global Future Starts Here. Book a free 1-on-1 study abroad consultation at our Ameerpet, Hyderabad office.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
