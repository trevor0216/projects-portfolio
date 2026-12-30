import type { Metadata, Viewport } from "next";
import { Gaegu } from "next/font/google";
import { SwirlProvider } from "@/components/SwirlTransition";
import "./globals.css";

const hand = Gaegu({ variable: "--font-gaegu", weight: "700", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jan Tai",
  description: "Jan Tai's personal projects.",
};

export const viewport: Viewport = { themeColor: "#faf7f0" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hand.variable} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col">
        {/* Satoshi, from Fontshare. */}
        <link
          rel="stylesheet"
          precedence="default"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
        />
        <SwirlProvider>{children}</SwirlProvider>
      </body>
    </html>
  );
}
