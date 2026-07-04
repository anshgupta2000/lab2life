export function MealPlan() {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
      <h2 className="text-3xl font-light text-gray-800 mb-8 text-center">
        7-Day Anti-Inflammatory Meal Plan
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4">Day 1</h3>
          <div className="space-y-3 text-sm">
            <div>
              <span className="font-medium text-orange-700">Breakfast:</span>
              <p className="text-gray-600">Golden Turmeric Poha</p>
            </div>
            <div>
              <span className="font-medium text-amber-700">Lunch:</span>
              <p className="text-gray-600">Red Lentil Spinach Dal</p>
            </div>
            <div>
              <span className="font-medium text-yellow-700">Dinner:</span>
              <p className="text-gray-600">Millet Khichdi</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4">Day 2</h3>
          <div className="space-y-3 text-sm">
            <div>
              <span className="font-medium text-green-700">Breakfast:</span>
              <p className="text-gray-600">Sprouted Moong Chilla</p>
            </div>
            <div>
              <span className="font-medium text-teal-700">Lunch:</span>
              <p className="text-gray-600">Quinoa Vegetable Biryani</p>
            </div>
            <div>
              <span className="font-medium text-emerald-700">Dinner:</span>
              <p className="text-gray-600">Bottle Gourd Soup</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4">Day 3</h3>
          <div className="space-y-3 text-sm">
            <div>
              <span className="font-medium text-blue-700">Breakfast:</span>
              <p className="text-gray-600">Oats Upma</p>
            </div>
            <div>
              <span className="font-medium text-indigo-700">Lunch:</span>
              <p className="text-gray-600">Chickpea Cauliflower Curry</p>
            </div>
            <div>
              <span className="font-medium text-purple-700">Dinner:</span>
              <p className="text-gray-600">Amaranth Leaves Curry</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4">Days 4-7</h3>
          <p className="text-gray-600 text-sm">
            Continue with varied combinations of these anti-inflammatory
            recipes, including seasonal vegetables and traditional Indian spices
            for optimal health benefits.
          </p>
        </div>
      </div>
    </div>
  );
}
