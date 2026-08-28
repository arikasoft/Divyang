import type { Metadata } from "next";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Providers from "@/app/providers";

import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://ajmsbihar.org";

export const metadata: Metadata = {
  metadataBase: new URL(
    SITE_URL
  ),

  title: {
    default:
      "दिव्यांग सहायता पोर्टल | Anand Jivan Foundation Trust",

    template:
      "%s | दिव्यांग सहायता पोर्टल",
  },

  description:
    "Anand Jivan Foundation Trust का दिव्यांग सहायता पोर्टल। दिव्यांग नागरिक सहायता के लिए ऑनलाइन आवेदन करें, आवेदन की स्थिति देखें और अपने खाते को सुरक्षित रूप से प्रबंधित करें।",

  keywords: [
    "दिव्यांग सहायता",
    "दिव्यांग पोर्टल",
    "दिव्यांग सहायता बिहार",
    "Divyang Assistance",
    "Divyang Portal",
    "Disability Assistance",
    "Anand Jivan Foundation Trust",
    "AJFT",
    "Bihar Divyang Assistance",
  ],

  authors: [
    {
      name:
        "Anand Jivan Foundation Trust",
    },
  ],

  creator:
    "Anand Jivan Foundation Trust",

  publisher:
    "Anand Jivan Foundation Trust",

  applicationName:
    "AJFT Divyang Portal",

  category:
    "Social Services",

  alternates: {
    canonical: SITE_URL,

    languages: {
      "hi-IN": SITE_URL,
      "en-IN": SITE_URL,
    },
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview":
        "large",

      "max-snippet":
        -1,

      "max-video-preview":
        -1,
    },
  },

  openGraph: {
    type: "website",

    locale: "hi_IN",

    alternateLocale: [
      "en_IN",
    ],

    url: SITE_URL,

    siteName:
      "AJFT Divyang Portal",

    title:
      "दिव्यांग सहायता पोर्टल | Anand Jivan Foundation Trust",

    description:
      "दिव्यांग नागरिकों के लिए सरल, सुरक्षित और सम्मानजनक ऑनलाइन सहायता पोर्टल।",

    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,

        alt:
          "AJFT Divyang Assistance Portal",
      },
    ],
  },

  twitter: {
    card:
      "summary_large_image",

    title:
      "दिव्यांग सहायता पोर्टल",

    description:
      "Anand Jivan Foundation Trust का दिव्यांग सहायता पोर्टल।",

    images: [
      "/icon.png",
    ],
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#F5F7FF] antialiased">

        <Providers>

          <Header />

          <main className="min-h-[calc(100vh-72px)]">
            {children}
          </main>

          <Footer />

        </Providers>

      </body>
    </html>
  );
}