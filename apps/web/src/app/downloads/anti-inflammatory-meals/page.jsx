"use client";

import {
  recipes,
  antiInflammatoryIngredients,
  benefits,
} from "@/data/anti-inflammatory-meals";
import { NavigationBar } from "@/components/anti-inflammatory-meals/NavigationBar";
import { HeroSection } from "@/components/anti-inflammatory-meals/HeroSection";
import { DownloadSection } from "@/components/anti-inflammatory-meals/DownloadSection";
import { Introduction } from "@/components/anti-inflammatory-meals/Introduction";
import { TopFoods } from "@/components/anti-inflammatory-meals/TopFoods";
import { FeaturedRecipes } from "@/components/anti-inflammatory-meals/FeaturedRecipes";
import { MealPlan } from "@/components/anti-inflammatory-meals/MealPlan";
import { ShoppingList } from "@/components/anti-inflammatory-meals/ShoppingList";
import { CtaSection } from "@/components/anti-inflammatory-meals/CtaSection";

export default function AntiInflammatoryMealsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50">
      <NavigationBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <HeroSection />
        <DownloadSection />
        <Introduction benefits={benefits} />
        <TopFoods ingredients={antiInflammatoryIngredients} />
        <FeaturedRecipes recipes={recipes} />
        <MealPlan />
        <ShoppingList />
        <CtaSection />
      </main>
    </div>
  );
}
