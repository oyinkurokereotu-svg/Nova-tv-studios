import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans } from "next/font/google";
import "./globals.css";
import { NovaProvider } from "@/components/NovaProvider";
import { AppShell } from "@/components/AppShell";
import { STUDIO_CONFIG } from "@/data/series";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-dm-sans",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: `${STUDIO_CONFIG.brandWordmark} — ${STUDIO_CONFIG.studioName}`,
  description:
    "Original 9:16 AI vertical short dramas by Nova TV Drama Series. Watch Episodes 1–5 free and unlock full seasons in one tap.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0b0b0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable}`}>
      <body className="min-h-screen font-sans antialiased selection:bg-crimson/30 selection:text-white">
        <NovaProvider>
          <AppShell>{children}</AppShell>
        </NovaProvider>
      </body>
    </html>
  );
}
