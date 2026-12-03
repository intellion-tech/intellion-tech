import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollRestoration from "@/components/ScrollRestoration";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/data/siteContent";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const SITE_TITLE =
  "Intellion Tech — Turnkey AI, Robotics & Data Science Labs for Schools";
const SITE_DESCRIPTION =
  "Turnkey B2B STEM infrastructure, lab engineering, and world-class curricula partnering with K-12 and high schools to cultivate the next generation of deep-tech leaders.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "EdTech B2B",
    "School Robotics Lab",
    "K-12 Artificial Intelligence",
    "Data Science Curriculum",
    "STEM Lab Infrastructure",
    "School Lab Setup",
  ],
  authors: [{ name: "Intellion Tech" }],
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Intellion Tech",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/intellion-logo.png",
        width: 1410,
        height: 418,
        alt: "Intellion Tech — Turnkey AI & Robotics Labs for Schools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/intellion-logo.png"],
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
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased scrollbar-none overflow-x-clip max-w-full`}
    >
      <body className="min-h-full flex flex-col bg-black text-white antialiased selection:bg-lime-300 selection:text-lime-900 scrollbar-none overflow-x-clip max-w-full w-full">
        <ScrollRestoration />
        <Header />
        <main className="flex-1 w-full max-w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
