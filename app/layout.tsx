import type { Metadata, Viewport } from "next";
import { Lato, Roboto } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FestiveWidget from "@/components/FestiveWidget";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import BackToTop from "@/components/BackToTop";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#259821",
};

export const metadata: Metadata = {
  title: "Milk, Dairy Products Manufacturer & Supplier | Heritage Foods",
  description:
    "Heritage is one of the well known leading Milk and dairy products - Curd, Paneer, Ghee, Butter, Cheese, Fresh Cream and Ice Cream Manufacturers and suppliers.",
  keywords: [
    "Heritage foods",
    "dairy products",
    "milk",
    "curd",
    "paneer",
    "ghee",
    "butter",
    "cheese",
    "lassi",
    "greek yogurt",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lato.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#343434]">
        <ScrollProgressBar />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <BackToTop />
        <FestiveWidget />
      </body>
    </html>
  );
}
