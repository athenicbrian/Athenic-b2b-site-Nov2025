import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./original.css";
import "./custom-animations.css";
import "./scroll-animations.css";
import ScrollAnimationProvider from "./components/ScrollAnimationProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: "Athenic – Crypto Retirement Accounts for Businesses",
  description: "Integrate tax-advantaged crypto retirement accounts into your wallet or crypto platform. Turn your users into long-term customers with DeFi retirement products.",
  keywords: ["crypto retirement API", "B2B crypto retirement", "crypto IRA integration", "DeFi retirement platform", "crypto wallet integration", "retirement accounts API", "tax-advantaged trading API", "crypto retirement for businesses"],
  authors: [{ name: "Athenic" }],
  creator: "Athenic",
  publisher: "Athenic",
  metadataBase: new URL("https://www.athenic.finance"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.athenic.finance",
    siteName: "Athenic Finance",
    title: "Athenic – Crypto Retirement Accounts for Businesses",
    description: "Integrate tax-advantaged crypto retirement accounts into your wallet or crypto platform. Turn your users into long-term customers with DeFi retirement products.",
    images: [
      {
        url: "/assets/social.png",
        width: 1200,
        height: 630,
        alt: "Athenic – Crypto Retirement Accounts for Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Athenic – Crypto Retirement Accounts for Businesses",
    description: "Integrate tax-advantaged crypto retirement accounts into your wallet or crypto platform. Turn your users into long-term customers with DeFi retirement products.",
    images: ["/assets/social.png"],
    creator: "@athenic",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/assets/favicon.ico", sizes: "any" },
      { url: "/assets/logo192.png", sizes: "192x192", type: "image/png" },
      { url: "/assets/logo512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/assets/logo192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ScrollAnimationProvider>{children}</ScrollAnimationProvider>
      </body>
    </html>
  );
}

