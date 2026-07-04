"use client";

import { useEffect } from "react";
import Chatbot from "../components/Chatbot";
import SomaIntroduction from "../components/SomaIntroduction";
import { programs } from "../data/homePageData";
import PageHeader from "../components/layout/PageHeader";
import HeroSection from "../components/home/HeroSection";
import LabToLifeSection from "../components/home/LabToLifeSection";
import ServicesSection from "../components/home/ServicesSection";
import SocialProofSection from "../components/home/SocialProofSection";
import ProgramsPreview from "../components/home/ProgramsPreview";
import FoundersSection from "../components/home/FoundersSection";
import FaqSection from "../components/home/FaqSection";
import CtaSection from "../components/home/CtaSection";
import PageFooter from "../components/home/PageFooter";
import GlobalStyles from "../components/home/GlobalStyles";
import SocialShare from "../components/SocialShare";
import MetaTags from "../components/MetaTags";
import {
  initPerformanceOptimizations,
  preloadImage,
  getOptimizedImageUrl,
} from "../utils/performance";

export default function HomePage() {
  const pageTitle = "Lab2Life - Transform Your Health Through Lab Analysis";
  const pageDescription =
    "Join 8,000+ people transforming their health with Lab2Life's expert-led programs. Get personalized insights from lab results with Dr. Shaifali & Dr. Sumit Gupta.";

  // Critical images to preload
  const criticalImages = [
    "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/",
    "https://ucarecdn.com/hero-lab-analysis.jpg",
    "https://ucarecdn.com/dr-shaifali-gupta.jpg",
  ];

  useEffect(() => {
    // Initialize performance optimizations
    initPerformanceOptimizations();

    // Preload critical images
    criticalImages.forEach((src) => {
      const optimizedSrc = getOptimizedImageUrl(src, {
        width: 1200,
        height: 630,
        quality: 85,
      });
      preloadImage(optimizedSrc, true);
    });
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Lab2Life",
    description: pageDescription,
    url: "https://lab2life.com",
    logo: getOptimizedImageUrl(
      "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/",
      { width: 400, height: 400 },
    ),
    image: getOptimizedImageUrl(
      "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/",
      { width: 1200, height: 630 },
    ),
    telephone: "+919687603795",
    email: "contact@lab2.life",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    medicalSpecialty: "Lifestyle Medicine",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "500",
      bestRating: "5",
    },
  };

  const breadcrumbs = [{ name: "Home", url: "https://lab2life.com" }];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      {/* Enhanced Meta Tags with performance optimizations */}
      <MetaTags
        title={pageTitle}
        description={pageDescription}
        image={getOptimizedImageUrl(
          "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/",
          { width: 1200, height: 630 },
        )}
        url="https://lab2life.com"
        type="website"
        keywords="lab analysis, lifestyle medicine, health transformation, blood work interpretation, personalized health, wellness programs, Dr. Shaifali Gupta, Dr. Sumit Gupta, AIIMS, preventive healthcare"
        structuredData={structuredData}
        breadcrumbs={breadcrumbs}
      />

      {/* Soma Introduction Modal for first-time visitors */}
      <SomaIntroduction />

      {/* Interactive AI Chatbot */}
      <Chatbot />

      {/* Fixed Navigation */}
      <PageHeader />

      {/* Hero Section - Critical above-the-fold content */}
      <HeroSection />

      {/* Transform Your Health from Lab to Life - NEW */}
      <LabToLifeSection />

      {/* Services Section - How we help (moved earlier) */}
      <ServicesSection />

      {/* Social Share - Floating - Positioned to avoid overlap with chatbot */}
      <SocialShare
        title={pageTitle}
        description={pageDescription}
        size="default"
        position="fixed-bottom-right"
        className="shadow-2xl"
      />

      {/* Social Proof Section */}
      <SocialProofSection />

      {/* Programs Preview (moved later) */}
      <ProgramsPreview programs={programs} />

      {/* Founders Section */}
      <FoundersSection />

      {/* Faq Section */}
      <FaqSection />

      {/* CTA Section */}
      <CtaSection />

      {/* Footer */}
      <PageFooter />

      {/* Enhanced Google Fonts - Loaded via performance utils */}
      <GlobalStyles />
    </div>
  );
}
