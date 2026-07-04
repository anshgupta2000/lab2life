import { useState } from "react";
import RecipeCard from "@/components/healing-smoothie-recipes/RecipeCard";

export default function RecipeCollection({ recipes }) {
  const [activeTab, setActiveTab] = useState("all");

  const allRecipes = [
    ...recipes.indian,
    ...recipes.continental,
    ...recipes.juices,
  ];

  const getActiveRecipes = () => {
    switch (activeTab) {
      case "indian":
        return recipes.indian;
      case "continental":
        return recipes.continental;
      case "juices":
        return recipes.juices;
      default:
        return allRecipes;
    }
  };

  const tabData = [
    { id: "all", label: "All Recipes", count: allRecipes.length },
    { id: "indian", label: "Indian Smoothies", count: recipes.indian.length },
    {
      id: "continental",
      label: "Continental Smoothies",
      count: recipes.continental.length,
    },
    {
      id: "juices",
      label: "Cold-Pressed Juices",
      count: recipes.juices.length,
    },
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
                  ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg"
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
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
