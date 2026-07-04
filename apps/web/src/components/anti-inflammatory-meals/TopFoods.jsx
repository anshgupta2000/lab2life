export function TopFoods({ ingredients }) {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
      <h2 className="text-3xl font-light text-gray-800 mb-8 text-center">
        Powerful Anti-Inflammatory Ingredients in Indian Cuisine
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ingredients.map((ingredient, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-2xl border border-yellow-200 hover:shadow-lg transition-all duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {ingredient.name}
            </h3>
            <p className="text-gray-600 mb-3">{ingredient.description}</p>
            <div className="bg-white/70 p-3 rounded-lg">
              <p className="text-sm font-medium text-orange-700">
                ✨ {ingredient.benefit}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
