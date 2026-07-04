"use client";

import { useResourcesTab } from "@/hooks/useResourcesTab";
import Soma from "@/components/Soma";
import PageHeader from "@/components/layout/PageHeader";
import PageFooter from "@/components/home/PageFooter";
import SocialShare from "@/components/SocialShare";
import HeroSection from "@/components/resources/HeroSection";
import TabNavigation from "@/components/resources/TabNavigation";
import ResourceContent from "@/components/resources/ResourceContent";
import CtaSection from "@/components/resources/CtaSection";

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useResourcesTab();

  const pageTitle =
    "Health Resources - Lab2Life | Free Guides, Assessments & Educational Content";
  const pageDescription =
    "Access free health resources including assessment tools, educational articles, and free downloads to support your health journey.";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      <Soma />
      <PageHeader />

      <HeroSection />

      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <ResourceContent activeTab={activeTab} />

      <CtaSection />

      <PageFooter />

      <div className="fixed bottom-6 right-6 z-40">
        <SocialShare
          title={pageTitle}
          description={pageDescription}
          size="small"
          className="shadow-2xl"
        />
      </div>
    </div>
  );
}
