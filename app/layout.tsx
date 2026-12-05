import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0F172A",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ebrandix.com"),

  title: {
    default: "Ebrandix — AI Social Media Content Generator",
    template: "%s | Ebrandix",
  },

  description:
    "Ebrandix helps businesses generate high-quality social media posts using AI. Automate your brand content in seconds.",

  keywords: [
    "AI marketing",
    "social media automation",
    "content generator",
    "branding tools",
    "small business marketing",
  ],

  authors: [{ name: "Ebrandix" }],
  creator: "Ebrandix",
  publisher: "Ebrandix",

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16" },
      {
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    title: "Ebrandix — AI Content Generator",
    description:
      "Generate high-performing social media posts instantly with AI.",
    url: "https://ebrandix.com",
    siteName: "Ebrandix",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ebrandix Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ebrandix — AI Content Generator",
    description:
      "Automate your brand’s social media with AI-powered content.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-[#0F172A] text-white">
        {children}
      </body>
    </html>
  );
}