import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-lora",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://solanabali.com"),
  title: "Solana Bali | Luxury Wellness Retreats",
  description:
    "Personalized wellness retreats in Bali with mindful movement, plant-based cuisine, and restorative nature experiences.",
  icons: { icon: "/images/logo-menu.png" },
  openGraph: {
    title: "Solana Bali | Luxury Wellness Retreats",
    description: "Deep immersions for lasting change in the heart of Bali.",
    images: ["/images/hero.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={lora.variable}>
      <body>{children}</body>
    </html>
  );
}
