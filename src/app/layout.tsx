import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Cinzel, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AVENGERS: DOOMSDAY — A Cinematic Movie Date Invitation",
  description:
    "Some dates are worth saving the universe for. An immersive cinematic movie date invitation for December 21, 2026.",
  openGraph: {
    title: "AVENGERS: DOOMSDAY — December 21, 2026",
    description: "Some dates are worth saving the universe for.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030604",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${bebas.variable} ${jakarta.variable} ${jetbrains.variable} dark`}
    >
      <body className="bg-[#030604] text-[#f3eef4] antialiased selection:bg-[#23cb36]/40 selection:text-[#c1e68a] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
