import type { Metadata } from "next";
import { Geist, Geist_Mono, Raleway, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { ClerkAuthProvider } from "@/components/clerk-provider";
import "./globals.css";

const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Open Heart Institute | A Sanctuary for All Seekers",
  description: "A place for people of all faiths, belief systems, and demographics to find common ground, share wisdom, and come in from the cold. Discover content from fellow travellers along the spiritual path.",
  keywords: [
    "spirituality",
    "interfaith",
    "meditation",
    "wisdom",
    "contemplation",
    "sanctuary",
    "mindfulness",
    "religious dialogue",
    "spiritual community",
  ],
  authors: [{ name: "The Open Heart Institute" }],
  openGraph: {
    title: "The Open Heart Institute",
    description: "A sanctuary for all seekers. Come in from the cold.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Open Heart Institute",
    description: "A sanctuary for all seekers. Come in from the cold.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${raleway.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClerkAuthProvider>
          <ThemeProvider attribute="class">
            {children}
          </ThemeProvider>
        </ClerkAuthProvider>
      </body>
    </html>
  );
}
