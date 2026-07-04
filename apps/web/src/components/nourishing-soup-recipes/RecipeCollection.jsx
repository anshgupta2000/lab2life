import RecipeCard from "./RecipeCard";
import { tabData } from "@/data/nourishing-soup-recipes";

export default function RecipeCollection({
  activeTab,
  setActiveTab,
  getActiveRecipes,
}) {
  return (
    <div className="mb-16">
      {/* Tab Navigation */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-2 mb-12 shadow-lg border border-white/20">
        <div className="flex flex-wrap gap-2">
          {tabData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-fit px-4 py-3 rounded-xl font-medium transition-all duration-300 text-sm ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg"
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
