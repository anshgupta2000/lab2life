import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Soma from "@/components/Soma";
import SomaCallout from "@/components/SomaCallout";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const metadata = {
  title:
    "Lab2Life | Transform Woe to WOW – Lifestyle Medicine for Disease Reversal",
  description:
    "Lab2Life helps you translate lab reports into lifestyle choices. We guide you with nutrition, exercise, stress management, and more to prevent and reverse chronic disease.",
  keywords:
    "lab analysis, lifestyle medicine, health transformation, blood work interpretation, personalized health, wellness programs, Dr. Shaifali Gupta, Dr. Pravina Kale, health consultation, metabolic health, digestive health, stress management, disease reversal",
  authors: [{ name: "Lab2Life", url: "https://www.lab2.life" }],
  creator: "Lab2Life",
  publisher: "Lab2Life",
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  canonical: "https://www.lab2.life",

  // Enhanced SEO
  category: "Healthcare",
  classification: "Health and Wellness",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // Language and locale
  language: "en-US",

  // Open Graph Enhanced - Optimized for WhatsApp
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.lab2.life",
    siteName: "Lab2Life",
    title: "Lab2Life | Transform Woe to WOW",
    description:
      "Lifestyle Medicine for Disease Reversal and Lasting Wellness. Where science meets soul.",
    images: [
      {
        url: "https://raw.createusercontent.com/0db087f6-a509-4d50-b9f3-2a374cbf0e69/",
        width: 1200,
        height: 630,
        alt: "Lab2Life - Transform Woe to WOW - Lifestyle Medicine for Disease Reversal",
        type: "image/png",
      },
    ],
    emails: ["contact@lab2.life"],
    phoneNumbers: ["+919687603795"],
    countryName: "India",
  },

  // Twitter Enhanced
  twitter: {
    card: "summary_large_image",
    title: "Lab2Life | Transform Woe to WOW",
    description:
      "Lifestyle Medicine for Disease Reversal and Lasting Wellness. Where science meets soul.",
    site: "@Lab2Life",
    creator: "@Lab2Life",
    images: [
      "https://raw.createusercontent.com/0db087f6-a509-4d50-b9f3-2a374cbf0e69/",
    ],
  },

  // Enhanced alternates for better SEO
  alternates: {
    canonical: "https://www.lab2.life",
    languages: {
      "en-US": "https://www.lab2.life",
      "hi-IN": "https://www.lab2.life/hi",
    },
  },

  // Verification codes (replace with actual)
  verification: {
    google: "your-google-verification-code",
    other: {
      "msvalidate.01": "your-bing-verification-code",
    },
  },

  // Theme and visual
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0d9488" },
    { media: "(prefers-color-scheme: dark)", color: "#14b8a6" },
  ],
  colorScheme: "light",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },

  // Apple specific
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Lab2Life",
  },

  // App-specific
  applicationName: "Lab2Life",
  generator: "Next.js",

  // Enhanced Icons
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  // Manifest
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Performance optimizations - Critical resource hints only */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://ucarecdn.com" />

        {/* Optimized font loading - Only essential fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* DNS prefetch for performance - Essential only */}
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />

        {/* Optimized Google Analytics GA4 - Async loading */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX', {
                page_title: document.title,
                page_location: window.location.href,
                send_page_view: true
              });
            `,
          }}
        />

        {/* Consolidated Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://lab2life.com/#organization",
                  name: "Lab2Life",
                  url: "https://lab2life.com",
                  logo: "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/webp/-/quality/85/",
                  image:
                    "https://raw.createusercontent.com/0db087f6-a509-4d50-b9f3-2a374cbf0e69/",
                  description:
                    "Expert-led health programs that bridge the gap between lab results and lifestyle transformation.",
                  founders: [
                    {
                      "@type": "Person",
                      name: "Dr. Shaifali Gupta",
                      jobTitle: "Lifestyle Medicine Doctor",
                      alumniOf: "AIIMS Delhi",
                    },
                    {
                      "@type": "Person",
                      name: "Dr. Sumit Gupta",
                      jobTitle: "Oro-Facial Pain Specialist",
                      alumniOf: "Maulana Azad Medical College",
                    },
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+91-9687603795",
                    contactType: "customer service",
                    availableLanguage: ["English", "Hindi"],
                    areaServed: "IN",
                  },
                  sameAs: [
                    "https://www.instagram.com/lab2.life",
                    "https://www.linkedin.com/company/lab2life",
                  ],
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "4.9",
                    ratingCount: "500",
                    bestRating: "5",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://lab2life.com/#website",
                  url: "https://lab2life.com",
                  name: "Lab2Life",
                  description:
                    "Transform your health through expert lab analysis and lifestyle medicine",
                  publisher: {
                    "@id": "https://lab2life.com/#organization",
                  },
                  potentialAction: {
                    "@type": "SearchAction",
                    target:
                      "https://lab2life.com/search?q={search_term_string}",
                    "query-input": "required name=search_term_string",
                  },
                },
                {
                  "@type": "MedicalBusiness",
                  "@id": "https://lab2life.com/#business",
                  name: "Lab2Life",
                  url: "https://lab2life.com",
                  telephone: "+91-9687603795",
                  email: "contact@lab2.life",
                  medicalSpecialty: "Lifestyle Medicine",
                  availableService: [
                    {
                      "@type": "MedicalTherapy",
                      name: "Lab Result Analysis",
                      description:
                        "Comprehensive analysis of blood work and lab results for health optimization",
                    },
                    {
                      "@type": "MedicalTherapy",
                      name: "Lifestyle Medicine Consultation",
                      description:
                        "Personalized lifestyle interventions based on laboratory findings",
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
        <QueryClientProvider client={queryClient}>
          {children}
          <Soma />
          <SomaCallout />
        </QueryClientProvider>
      </body>
    </html>
  );
}
