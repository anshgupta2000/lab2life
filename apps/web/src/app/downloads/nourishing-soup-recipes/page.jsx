"use client";

import Header from "@/components/nourishing-soup-recipes/Header";
import HeroSection from "@/components/nourishing-soup-recipes/HeroSection";
import DownloadSection from "@/components/nourishing-soup-recipes/DownloadSection";
import RecipeCollection from "@/components/nourishing-soup-recipes/RecipeCollection";
import FeaturesGrid from "@/components/nourishing-soup-recipes/FeaturesGrid";
import BenefitsSection from "@/components/nourishing-soup-recipes/BenefitsSection";
import CtaSection from "@/components/nourishing-soup-recipes/CtaSection";
import { useNourishingSoupRecipes } from "@/hooks/useNourishingSoupRecipes";

export default function NourishingSoupRecipesPage() {
  const {
    email,
    setEmail,
    name,
    setName,
    phone,
    setPhone,
    isSubscribed,
    isLoading,
    error,
    activeTab,
    setActiveTab,
    getActiveRecipes,
    handleDownload,
  } = useNourishingSoupRecipes();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <HeroSection />

        <DownloadSection
          isSubscribed={isSubscribed}
          error={error}
          handleDownload={handleDownload}
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          phone={phone}
          setPhone={setPhone}
          isLoading={isLoading}
        />

        <RecipeCollection
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          getActiveRecipes={getActiveRecipes}
        />

        <FeaturesGrid />

        <BenefitsSection />

        <CtaSection />
      </div>
    </div>
  );
}
