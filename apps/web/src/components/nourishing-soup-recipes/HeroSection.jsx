import { ArrowLeft, Soup } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="text-center mb-16">
      <a
        href="/resources"
        className="inline-flex items-center text-amber-600 hover:text-amber-800 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Resources
      </a>

      <div className="inline-flex items-center justify-center bg-gradient-to-r from-amber-400 to-orange-400 rounded-full p-4 mb-6 shadow-lg">
        <Soup className="h-8 w-8 text-white" />
      </div>

      <h1 className="text-4xl md:text-6xl font-light text-gray-800 mb-6">
        Healing{" "}
        <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent font-medium">
          Soup Collection
        </span>
      </h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
        30+ Whole Food Plant-Based Soup Recipes - Comfort Food That Heals Your
        Body
      </p>

      {/* Key Features */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-amber-100">
          <span className="text-amber-700 font-medium">🍽️ 30+ Recipes</span>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-green-100">
          <span className="text-green-700 font-medium">
            🌱 100% Plant-Based
          </span>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-blue-100">
          <span className="text-blue-700 font-medium">
            ⏰ Batch Cooking Tips
          </span>
        </div>
      </div>
    </div>
  );
}
