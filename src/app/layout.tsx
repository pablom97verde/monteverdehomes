import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Monteverde Homes | Luxury Real Estate",
    template: "%s | Monteverde Homes"
  },
  description: "Luxury modern real estate listings, private tours and premium estate advisory.",
  openGraph: {
    title: "Monteverde Homes",
    description: "Luxury modern real estate listings and private viewings.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-surface text-on-surface antialiased">
        {children}
        <Toaster richColors position="top-right" toastOptions={{ className: "font-body-md" }} />
      </body>
    </html>
  );
}
