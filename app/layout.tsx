import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ForceLightMode } from "@/components/ForceLightMode";
import { LangProvider } from "@/components/LangProvider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "ClenorX Foundation — Financial Literacy for Children & SHGs in Rural India",
    template: "%s | ClenorX Foundation",
  },
  description:
    "ClenorX Foundation is a not-for-profit NGO empowering children and Self-Help Groups (SHGs) in rural Karnataka, India with practical financial literacy education. Donate or volunteer today.",
  keywords: [
    "ClenorX Foundation",
    "financial literacy India",
    "NGO Karnataka",
    "rural India education",
    "children financial education",
    "Self-Help Groups SHG",
    "not-for-profit India",
    "donate NGO India",
    "volunteer rural education",
    "Shikaripura Karnataka",
    "financial awareness children",
  ],
  authors: [{ name: "ClenorX Foundation" }],
  creator: "ClenorX Foundation",
  publisher: "ClenorX Foundation",
  metadataBase: new URL("https://clenorx-foundation-1-one.vercel.app"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
  },
  openGraph: {
    title: "ClenorX Foundation — Financial Literacy for All",
    description:
      "Empowering children and communities in rural India with practical financial literacy. Join us as a donor or volunteer.",
    url: "https://clenorx-foundation-1-one.vercel.app",
    siteName: "ClenorX Foundation",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "ClenorX Foundation Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ClenorX Foundation — Financial Literacy for All",
    description:
      "Empowering children and SHGs in rural India with financial literacy education.",
    images: ["/logo.png"],
    creator: "@ClenorXStudio",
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
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#2563EB",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light" data-theme="light" suppressHydrationWarning style={{ colorScheme: "light" }}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              name: "ClenorX Foundation",
              url: "https://clenorx-foundation-1-one.vercel.app",
              logo: "https://clenorx-foundation-1-one.vercel.app/logo.png",
              description:
                "ClenorX Foundation is a not-for-profit organization empowering children and Self-Help Groups in rural India with financial literacy education.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Devaraj Aras Nagar, Opposite to Marikamba Temple",
                addressLocality: "Shikaripura",
                addressRegion: "Karnataka",
                postalCode: "577427",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-97430-85298",
                contactType: "customer service",
              },
              sameAs: [
                "https://www.facebook.com/ClenorXFoundation",
                "https://twitter.com/ClenorXStudio",
                "https://www.instagram.com/clenorx.foundation",
                "https://www.linkedin.com/company/clenorxfoundation",
                "https://www.youtube.com/@ClenorXFoundation",
              ],
            }),
          }}
        />
      </head>
      <body className="light bg-background text-foreground" style={{ colorScheme: "light" }}>
        <ForceLightMode />
        <LangProvider>
          {children}
          <Toaster richColors position="top-right" />
        </LangProvider>
      </body>
    </html>
  );
}

