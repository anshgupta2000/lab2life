import { Clock, Heart } from "lucide-react";

export default function RecipeCard({ recipe }) {
  return (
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
        <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
          {recipe.calories}
        </div>
        <div className="absolute top-4 left-4 bg-white/90 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
          Serves {recipe.servings}
        </div>
      </div>

      {/* Recipe Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {recipe.name}
        </h3>

        {/* Timing */}
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <Clock className="h-4 w-4 mr-1" />
          Prep: {recipe.prepTime} • Cook: {recipe.cookTime}
        </div>

        {/* Ingredients */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Key Ingredients:
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
              <li key={index} className="flex items-start">
                <span className="text-amber-400 mr-2">•</span>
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
                <span className="text-amber-400 mr-2 font-medium">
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

        {/* Health Tip */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-3">
          <div className="flex items-start">
            <Heart className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
            <div>
              <span className="text-xs font-medium text-green-700 block mb-1">
                Health Benefits:
              </span>
              <span className="text-xs text-green-600">{recipe.tips}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
