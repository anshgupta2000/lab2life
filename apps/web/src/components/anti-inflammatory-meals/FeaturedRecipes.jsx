"use client";

import { useState } from "react";
import { Clock, Users, Heart, Star } from "lucide-react";

export function FeaturedRecipes({ recipes }) {
  const [activeTab, setActiveTab] = useState("all");

  const allRecipes = [
    ...recipes.breakfast,
    ...recipes.lunch,
    ...recipes.dinner,
    ...recipes.snacks,
  ];

  const getActiveRecipes = () => {
    switch (activeTab) {
      case "breakfast":
        return recipes.breakfast;
      case "lunch":
        return recipes.lunch;
      case "dinner":
        return recipes.dinner;
      case "snacks":
        return recipes.snacks;
      default:
        return allRecipes;
    }
  };

  const tabData = [
    { id: "all", label: "All Recipes", count: allRecipes.length },
    { id: "breakfast", label: "Breakfast", count: recipes.breakfast.length },
    { id: "lunch", label: "Lunch", count: recipes.lunch.length },
    { id: "dinner", label: "Dinner", count: recipes.dinner.length },
    { id: "snacks", label: "Snacks & Drinks", count: recipes.snacks.length },
  ];

  return (
    <div className="mb-16">
      {/* Tab Navigation */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-2 mb-12 shadow-lg border border-white/20">
        <div className="flex flex-wrap gap-2">
          {tabData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-fit px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg"
                  : "text-gray-600 hover:bg-white/80"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {getActiveRecipes().map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white/70 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
          >
            {/* Recipe Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {recipe.calories}
              </div>
            </div>

            {/* Recipe Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {recipe.name}
              </h3>

              <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {recipe.prepTime}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {recipe.servings} servings
                </div>
              </div>

              {/* Ingredients */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Key Ingredients:
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {recipe.ingredients
                    .slice(0, 3)
                    .map((ingredient, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-400 mr-2">•</span>
                        {ingredient}
                      </li>
                    ))}
                  {recipe.ingredients.length > 3 && (
                    <li className="text-gray-500 italic">
                      ...and {recipe.ingredients.length - 3} more
                    </li>
                  )}
                </ul>
              </div>

              {/* Instructions Preview */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Quick Steps:
                </h4>
                <ol className="text-sm text-gray-600 space-y-1">
                  {recipe.instructions.slice(0, 2).map((step, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-400 mr-2 font-medium">
                        {index + 1}.
                      </span>
                      {step}
                    </li>
                  ))}
                  {recipe.instructions.length > 2 && (
                    <li className="text-gray-500 italic ml-4">
                      ...{recipe.instructions.length - 2} more steps
                    </li>
                  )}
                </ol>
              </div>

              {/* Anti-Inflammatory Benefits */}
              <div className="bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-xl p-3 mb-4">
                <div className="flex items-start">
                  <Heart className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-medium text-green-700 block mb-1">
                      Anti-Inflammatory Benefits:
                    </span>
                    <span className="text-xs text-green-600">
                      {recipe.antiInflammatoryBenefits}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pro Tip */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-3">
                <div className="flex items-start">
                  <Star className="h-4 w-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-medium text-yellow-700 block mb-1">
                      Pro Tip:
                    </span>
                    <span className="text-xs text-yellow-600">
                      {recipe.tips}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
