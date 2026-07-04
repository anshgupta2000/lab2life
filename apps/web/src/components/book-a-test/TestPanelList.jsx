import { useState } from "react";
import TestPanelCard from "./TestPanelCard";

export default function TestPanelList({ testPanels, onBookTest }) {
  const [activeCategory, setActiveCategory] = useState("Program Packages");

  // Group tests by category
  const categories = [
    "Program Packages",
    "Health Packages",
    "Specialized Panels",
    "Individual Tests",
  ];

  const filteredPanels = testPanels.filter(
    (panel) => panel.category === activeCategory,
  );

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4">
            Choose Your Test Panel
          </h2>
          <p className="text-xl text-gray-600">
            Each panel is designed to support your specific health journey
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? "bg-[#28a745] text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Test count indicator */}
        <div className="text-center mb-8">
          <p className="text-gray-600">
            {filteredPanels.length} {activeCategory.toLowerCase()} available
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPanels.map((panel, index) => (
            <TestPanelCard
              key={`${activeCategory}-${index}`}
              panel={panel}
              onBookTest={onBookTest}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
