import { ArrowLeft, Heart } from "lucide-react";

export function HeroSection() {
  return (
    <div className="text-center mb-16">
      <a
        href="/resources"
        className="inline-flex items-center text-green-600 hover:text-green-800 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Resources
      </a>

      <div className="inline-flex items-center justify-center bg-gradient-to-r from-green-400 to-teal-400 rounded-full p-4 mb-6 shadow-lg">
        <Heart className="h-8 w-8 text-white" />
      </div>

      <h1 className="text-4xl md:text-6xl font-light text-gray-800 mb-6">
        Anti-Inflammatory{" "}
        <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent font-medium">
          Indian Meals
        </span>
      </h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
        25+ Whole Food Plant-Based Indian Recipes to Reduce Inflammation & Boost
        Immunity
      </p>

      {/* Key Features */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-green-100">
          <span className="text-green-700 font-medium">🌿 25+ Recipes</span>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-teal-100">
          <span className="text-teal-700 font-medium">
            🔥 Anti-Inflammatory
          </span>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-blue-100">
          <span className="text-blue-700 font-medium">🇮🇳 Indian Cuisine</span>
        </div>
      </div>
    </div>
  );
}
