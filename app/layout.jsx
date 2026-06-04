import { Geist, Geist_Mono, Cairo } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "../context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo",
});

/* ================= SEO ================= */

export const metadata = {
  metadataBase: new URL("https://skyrocgroup.com"),

  title: {
    default: "Sky Rocket | حلول الشبكات والراوتر و WiFi في السعودية",
    template: "%s | Sky Rocket",
  },

  description:
    "Sky Rocket شركة متخصصة في حلول الشبكات والاتصالات في السعودية، نقدم أجهزة راوتر، مقويات شبكة، معدات WiFi، إكسسوارات شبكات، وحلول تقنية متكاملة بجودة عالية وأسعار تنافسية.",

  keywords: [
    "Sky Rocket",
    "راوتر السعودية",
    "أجهزة راوتر",
    "معدات شبكات",
    "WiFi Saudi Arabia",
    "Network solutions KSA",
    "تقوية الشبكة",
    "أجهزة إنترنت",
    "Router Jeddah",
    "Networking equipment",
    "WiFi extender",
  ],

  authors: [{ name: "Sky Rocket" }],
  creator: "Sky Rocket",
  publisher: "Sky Rocket",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "https://skyrocgroup.com",
    siteName: "Sky Rocket",

    title: "Sky Rocket | حلول شبكات وراوتر في السعودية",

    description:
      "شركة متخصصة في حلول الشبكات، أجهزة الراوتر، تقوية WiFi، ومعدات الإنترنت في السعودية.",

    images: [
      {
        url: "/images/icon.png",
        width: 1200,
        height: 630,
        alt: "Sky Rocket Networking Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Sky Rocket",
    description: "Networking & WiFi solutions in Saudi Arabia",
    images: ["/images/icon.png"],
  },

  icons: {
    icon: "/images/icon.png",
    shortcut: "/images/icon.png",
    apple: "/images/icon.png",
  },

  category: "technology",
};

/* ================= VIEWPORT ================= */

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#006ad8",
};

/* ================= ROOT LAYOUT ================= */

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Google verification */}
        <meta
          name="google-site-verification"
          content="jvktmgUC2qLulIGJRGUZX4FVEkBW_SEggy-k8d88iQM"
        />

        {/* FAVICONS (FULL SET) */}
        <link rel="icon" href="/images/icon.png" />
        <link rel="shortcut icon" href="/images/icon.png" />
        <link rel="apple-touch-icon" href="/images/icon.png" />
        <link rel="apple-touch-icon-precomposed" href="/images/icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Safari pinned tab */}
        <link rel="mask-icon" href="/images/icon.png" color="#006ad8" />

        {/* Theme */}
        <meta name="theme-color" content="#006ad8" />

        {/* Structured Data SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              name: "Sky Rocket",
              url: "https://skyrocgroup.com",
              description:
                "Networking devices, routers, WiFi solutions in Saudi Arabia",
              areaServed: "Saudi Arabia",
              serviceType: "Networking & Electronics Store",
            }),
          }}
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} antialiased`}
      >
        <LanguageProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
