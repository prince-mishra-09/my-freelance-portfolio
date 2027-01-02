import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: '#0C0D0C',
};

export const metadata = {
  metadataBase: new URL('https://xwaked.com'),
  title: "Xwaked — Websites That Make Indian Businesses Look Worth Choosing",
  description: "I design and develop custom, high-speed, high-trust websites for clinics, professional firms, showrooms, and modern businesses across India — built to earn trust and generate enquiries.",
  keywords: [
    "web design india",
    "clinic website designer",
    "hospital website development",
    "ca firm website",
    "accounting firm website design",
    "showroom website design",
    "next.js developer india",
    "freelance website developer india",
    "prince mishra",
    "xwaked"
  ],
  authors: [{ name: "Prince Mishra", url: "https://xwaked.com/about" }],
  creator: "Prince Mishra",
  alternates: {
    canonical: 'https://xwaked.com',
  },
  openGraph: {
    title: "Xwaked — Websites That Make Indian Businesses Look Worth Choosing",
    description: "Custom, fast, and high-trust websites for clinics, professional firms, showrooms, and growing businesses across India.",
    url: 'https://xwaked.com',
    siteName: 'Xwaked Portfolio',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Xwaked — Websites That Make Indian Businesses Look Worth Choosing",
    description: "Custom, fast, and high-trust websites for clinics, professional firms, showrooms, and growing businesses across India.",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "XWAKED",
    "url": "https://xwaked.com",
    "logo": "https://xwaked.com/images/xwaked-brand/xwaked-icon.png",
    "image": "https://xwaked.com/opengraph-image.png",
    "description": "Custom web design and full-stack development for Indian clinics, professional firms, showrooms, and premium businesses.",
    "telephone": "+91-9889338352",
    "email": "mrprimi91@gmail.com",
    "priceRange": "₹14,999 - ₹49,999",
    "founder": {
      "@type": "Person",
      "name": "Prince Mishra",
      "jobTitle": "Lead Website Designer & Developer",
      "url": "https://xwaked.com/about"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    },
    "areaServed": "India",
    "sameAs": [
      "https://api.whatsapp.com/send?phone=919889338352",
      "https://www.instagram.com/az.xwaked",
      "https://www.facebook.com/profile.php?id=61598239775926"
    ]
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
