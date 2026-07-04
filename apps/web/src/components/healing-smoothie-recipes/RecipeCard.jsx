import { Star } from "lucide-react";

export default function RecipeCard({ recipe }) {
  return (
    <div
      className="bg-white/70 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
    >
      {/* Recipe Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
          {recipe.calories}
        </div>
      </div>

      {/* Recipe Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          {recipe.name}
        </h3>

        {/* Ingredients */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Ingredients:
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {recipe.ingredients
              .slice(0, 3)
              .map((ingredient, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-orange-400 mr-2">•</span>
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

        {/* Instructions */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Quick Steps:
          </h4>
          <ol className="text-sm text-gray-600 space-y-1">
            {recipe.instructions.slice(0, 2).map((step, index) => (
              <li key={index} className="flex items-start">
                <span className="text-orange-400 mr-2 font-medium">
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
  );
}
