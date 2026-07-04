import {
  BookOpen,
  Download,
  Clipboard,
  Play,
  ShoppingCart,
} from "lucide-react";

const tabs = [
  { id: "articles", label: "Articles", icon: BookOpen },
  { id: "videos", label: "Videos", icon: Play },
  { id: "downloads", label: "Downloads", icon: Download },
  { id: "assessments", label: "Assessments", icon: Clipboard },
  { id: "books", label: "Books", icon: ShoppingCart },
];

export default function TabNavigation({ activeTab, setActiveTab }) {
  return (
    <section className="py-8 md:py-12 bg-gradient-to-r from-white/30 via-purple-50/30 to-pink-50/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex justify-center">
          {/* Mobile: Grid layout */}
          <div className="md:hidden grid grid-cols-2 gap-2 w-full max-w-md bg-white/80 backdrop-blur-sm rounded-2xl p-3 shadow-lg border border-gray-200/50">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group relative px-3 py-3 text-sm font-medium rounded-xl transition-all duration-300 ease-in-out flex items-center justify-center gap-2 ${
                    isActive
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105"
                      : "text-gray-700 hover:text-purple-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50"
                  }`}
                >
                  <tab.icon
                    className={`w-4 h-4 transition-all duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-gray-500 group-hover:text-purple-500 group-hover:scale-110"
                    }`}
                  />
                  <span className="whitespace-nowrap text-xs">{tab.label}</span>

                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl opacity-20 animate-pulse"></div>
                  )}

                  {/* Hover effect for inactive tabs */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-30"></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop: Inline flex layout */}
          <div className="hidden md:inline-flex items-center bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-gray-200/50">
            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group relative px-6 lg:px-8 py-4 text-base font-medium rounded-xl transition-all duration-300 ease-in-out flex items-center gap-3 ${
                    isActive
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105"
                      : "text-gray-700 hover:text-purple-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50"
                  } ${index < tabs.length - 1 ? "mr-1" : ""}`}
                >
                  <tab.icon
                    className={`w-5 h-5 transition-all duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-gray-500 group-hover:text-purple-500 group-hover:scale-110"
                    }`}
                  />
                  <span className="whitespace-nowrap">{tab.label}</span>

                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl opacity-20 animate-pulse"></div>
                  )}

                  {/* Hover effect for inactive tabs */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-30"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
