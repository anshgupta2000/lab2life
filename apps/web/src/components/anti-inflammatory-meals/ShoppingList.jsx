import { Leaf, Heart, ChefHat } from "lucide-react";

export function ShoppingList() {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
      <h2 className="text-3xl font-light text-gray-800 mb-8 text-center">
        Weekly Anti-Inflammatory Shopping List
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <Leaf className="h-5 w-5 mr-2 text-green-600" />
            Spices & Herbs
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li>• Fresh turmeric and ginger</li>
            <li>• Cumin and coriander seeds</li>
            <li>• Fresh curry leaves</li>
            <li>• Cinnamon sticks</li>
            <li>• Black pepper</li>
            <li>• Fresh cilantro and mint</li>
          </ul>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <Heart className="h-5 w-5 mr-2 text-blue-600" />
            Grains & Legumes
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li>• Quinoa and millets</li>
            <li>• Red and yellow lentils</li>
            <li>• Chickpeas and moong dal</li>
            <li>• Flattened rice (poha)</li>
            <li>• Steel-cut oats</li>
            <li>• Brown rice</li>
          </ul>
        </div>
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <ChefHat className="h-5 w-5 mr-2 text-purple-600" />
            Vegetables
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li>• Spinach and amaranth leaves</li>
            <li>• Bottle gourd and cauliflower</li>
            <li>• Bell peppers and tomatoes</li>
            <li>• Onions and garlic</li>
            <li>• Carrots and green beans</li>
            <li>• Fresh green chilies</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
