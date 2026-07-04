"use client";

import { useEffect } from "react";
import Soma from "@/components/Soma";
import PageHeader from "@/components/layout/PageHeader";
import PageFooter from "@/components/home/PageFooter";
import SocialShare from "@/components/SocialShare";
import MetaTags from "@/components/MetaTags";
import { programs } from "@/data/programsData";
import HeroSection from "@/components/programs/HeroSection";
import ProgramStats from "@/components/programs/ProgramStats";
import ProgramCard from "@/components/programs/ProgramCard";
import ProgramBenefits from "@/components/programs/ProgramBenefits";
import HowItWorks from "@/components/programs/HowItWorks";
import CtaSection from "@/components/programs/CtaSection";
import { Star, Target, TestTube } from "lucide-react";

export default function ProgramsPage() {
  const pageTitle =
    "Health Programs - Lab2Life | Evidence-Based Lifestyle Medicine Programs";
  const pageDescription =
    "Explore Lab2Life's signature health transformation programs including our flagship Reset & Rise program. Science-backed programs for comprehensive wellness transformation. Expert-guided lifestyle medicine.";
  const pageKeywords =
    "health programs, lifestyle medicine, reset and rise, flagship program, blood sugar management, cholesterol optimization, weight loss program, gut health, lifestyle medicine programs, Lab2Life programs, health transformation";

  // Group programs by tier for better organization
  const tier1Programs = programs.filter((program) => program.tier === 1);
  const tier2Programs = programs.filter((program) => program.tier === 2);
  const tier3Programs = programs.filter((program) => program.tier === 3);

  // Add comprehensive structured data for programs
  useEffect(() => {
    const programsStructuredData = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Lab2Life Health Transformation Programs",
      description:
        "Evidence-based lifestyle medicine programs for comprehensive health transformation",
      numberOfItems: programs.length,
      itemListElement: programs.map((program, index) => ({
        "@type": "Course",
        position: index + 1,
        name: program.title,
        description: program.description,
        courseCode: program.slug,
        provider: {
          "@type": "Organization",
          name: "Lab2Life",
          url: "https://lab2life.com",
        },
        instructor: {
          "@type": "Person",
          name: "Dr. Shaifali Gupta",
          jobTitle: "Lifestyle Medicine Doctor",
          affiliation: {
            "@type": "Organization",
            name: "Lab2Life",
          },
        },
        coursePrerequisites: "Basic health assessment",
        educationalLevel: "Beginner to Advanced",
        teaches: program.features || [
          "Lifestyle Medicine",
          "Health Optimization",
          "Lab Analysis",
        ],
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
          courseWorkload: program.duration || "4-12 weeks",
          instructor: {
            "@type": "Person",
            name: "Dr. Shaifali Gupta",
          },
        },
        offers: {
          "@type": "Offer",
          category: "Health Program",
          availability: "https://schema.org/InStock",
          validFrom: "2024-01-01",
          priceRange: "₹₹",
          url: `https://lab2life.com/programs/${program.slug}`,
        },
      })),
    };

    // Add educational organization schema
    const educationalOrgSchema = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "Lab2Life",
      alternateName: "Lab2Life Health Transformation",
      description:
        "Leading provider of evidence-based lifestyle medicine education and health transformation programs",
      url: "https://lab2life.com",
      logo: "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/",
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9687603795",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
        areaServed: "IN",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Health Transformation Programs",
        itemListElement: programs.map((program) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Course",
            name: program.title,
            description: program.description,
          },
        })),
      },
      faculty: [
        {
          "@type": "Person",
          name: "Dr. Shaifali Gupta",
          jobTitle: "Lifestyle Medicine Doctor",
          alumniOf: "AIIMS Delhi",
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Medical Degree",
          },
        },
      ],
    };

    // Add FAQ schema for programs
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is included in Lab2Life health programs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our programs include comprehensive lab analysis, personalized lifestyle interventions, expert consultations with Dr. Shaifali Gupta, ongoing support, and evidence-based protocols for lasting health transformation.",
          },
        },
        {
          "@type": "Question",
          name: "How long do the health programs take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Program duration varies from 4-24 weeks depending on your health goals and chosen program. Our flagship Reset & Rise program typically runs for 8-12 weeks with ongoing support.",
          },
        },
        {
          "@type": "Question",
          name: "Are the programs suitable for beginners?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, our programs are designed for all levels. We provide personalized guidance based on your current health status and experience level with lifestyle medicine.",
          },
        },
        {
          "@type": "Question",
          name: "What makes Lab2Life programs different?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our programs uniquely bridge lab results with lifestyle interventions, led by AIIMS board-certified lifestyle medicine doctors with evidence-based protocols and personalized care.",
          },
        },
      ],
    };

    const addStructuredData = (data, id) => {
      const existing = document.getElementById(id);
      if (existing) existing.remove();

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = id;
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    };

    addStructuredData(programsStructuredData, "programs-structured-data");
    addStructuredData(educationalOrgSchema, "educational-org-schema");
    addStructuredData(faqSchema, "programs-faq-schema");

    return () => {
      [
        "programs-structured-data",
        "educational-org-schema",
        "programs-faq-schema",
      ].forEach((id) => {
        const script = document.getElementById(id);
        if (script) script.remove();
      });
    };
  }, []);

  const breadcrumbs = [
    { name: "Home", url: "https://lab2life.com" },
    { name: "Programs", url: "https://lab2life.com/programs" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      <MetaTags
        title={pageTitle}
        description={pageDescription}
        keywords={pageKeywords}
        type="website"
        breadcrumbs={breadcrumbs}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: pageTitle,
          description: pageDescription,
          url: "https://lab2life.com/programs",
          mainEntity: {
            "@type": "ItemList",
            name: "Health Programs",
            numberOfItems: programs.length,
          },
        }}
      />

      <Soma />
      <PageHeader />

      <HeroSection />

      <ProgramStats />

      {/* Featured Programs Section - All Under Specialized Health Programs */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50/50 via-teal-50/50 to-cyan-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* All Programs Under Specialized Health Programs */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
                <Target className="h-4 w-4 mr-2" />
                Specialized Health Programs
              </div>
              <h3 className="text-2xl md:text-3xl font-light text-gray-900 mb-4">
                Evidence-Based Health Transformation
              </h3>
              <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
                Comprehensive programs tailored to your specific health needs
                and goals. Each program is designed with evidence-based
                protocols for lasting transformation.
              </p>
            </div>

            {/* All Programs Grid - Equal Importance */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {/* Decode Your Blood Report */}
              {tier1Programs.map((program, index) => (
                <ProgramCard key={`tier1-${index}`} program={program} />
              ))}

              {/* All Other Specialized Programs */}
              {tier3Programs.map((program, index) => (
                <ProgramCard key={`tier3-${index}`} program={program} />
              ))}

              {/* Reset & Rise */}
              {tier2Programs.map((program, index) => (
                <ProgramCard key={`tier2-${index}`} program={program} />
              ))}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 max-w-2xl mx-auto mt-8">
              <p className="text-yellow-800 text-sm">
                <strong>Note:</strong> Some specialized programs require a
                health consultation to determine suitability and pricing.
              </p>
            </div>
          </div>

          {/* Mobile CTA Section */}
          <div className="mt-16 md:hidden">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-teal-200/50 shadow-xl text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Ready to Transform Your Health?
              </h3>
              <p className="text-gray-600 mb-6">
                Take our assessment or book a free consultation call
              </p>
              <div className="space-y-3">
                <a
                  href="/assessments/stress-lifestyle"
                  className="block w-full px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all font-semibold shadow-lg"
                >
                  🎯 Find My Perfect Program
                </a>
                <a
                  href="/get-in-touch"
                  className="block w-full px-6 py-3 border-2 border-teal-300 text-teal-700 rounded-full hover:bg-teal-50 transition-all font-medium"
                >
                  📞 Book Free Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProgramBenefits />
      <HowItWorks />
      <CtaSection />

      <div className="fixed bottom-6 right-6 z-40">
        <SocialShare
          title={pageTitle}
          description={pageDescription}
          size="small"
          className="shadow-2xl"
        />
      </div>

      <PageFooter />
    </div>
  );
}
