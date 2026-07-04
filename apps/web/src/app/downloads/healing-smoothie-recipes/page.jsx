"use client";

import { useHealingSmoothieRecipes } from "@/hooks/useHealingSmoothieRecipes";
import { recipes } from "@/data/healingSmoothieRecipes";
import NavigationBar from "@/components/healing-smoothie-recipes/NavigationBar";
import HeaderSection from "@/components/healing-smoothie-recipes/HeaderSection";
import StatusMessages from "@/components/healing-smoothie-recipes/StatusMessages";
import DownloadForm from "@/components/healing-smoothie-recipes/DownloadForm";
import RecipeCollection from "@/components/healing-smoothie-recipes/RecipeCollection";
import CtaSection from "@/components/healing-smoothie-recipes/CtaSection";

export default function HealingSmoothieRecipesPage() {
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
    handleDownload,
  } = useHealingSmoothieRecipes();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50">
      <NavigationBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <HeaderSection />
        <StatusMessages isSubscribed={isSubscribed} error={error} />

        {!isSubscribed && (
          <DownloadForm
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            phone={phone}
            setPhone={setPhone}
            isLoading={isLoading}
            handleDownload={handleDownload}
          />
        )}

        <RecipeCollection recipes={recipes} />
        <CtaSection />
      </div>
    </div>
  );
}
