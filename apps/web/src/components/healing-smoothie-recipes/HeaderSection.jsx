import { ArrowLeft, Coffee } from "lucide-react";

export default function HeaderSection() {
  return (
    <div className="text-center mb-16">
      <a
        href="/resources"
        className="inline-flex items-center text-orange-600 hover:text-orange-800 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Resources
      </a>

      <div className="inline-flex items-center justify-center bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full p-4 mb-6 shadow-lg">
        <Coffee className="h-8 w-8 text-white" />
      </div>

      <h1 className="text-4xl md:text-6xl font-light text-gray-800 mb-6">
        Healthy{" "}
        <span className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent font-medium">
          Smoothie Collection
        </span>
      </h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
        30 Dairy-Free, Low-Calorie Recipes - All Under 200 Calories &
        Naturally Sweetened
      </p>

      {/* Key Features */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-orange-100">
          <span className="text-orange-700 font-medium">📖 30 Recipes</span>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-green-100">
          <span className="text-green-700 font-medium">
            🔥 Under 200 Cal
          </span>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-blue-100">
          <span className="text-blue-700 font-medium">🥛 Dairy-Free</span>
        </div>
      </div>
    </div>
  );
}
