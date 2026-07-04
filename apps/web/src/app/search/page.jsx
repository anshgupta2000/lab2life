"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Calendar,
  ExternalLink,
  FileText,
  Activity,
  Book,
  Users,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import PageFooter from "../../components/home/PageFooter";
import Soma from "../../components/Soma";
import SearchComponent from "../../components/Search";

export default function SearchPage() {
  const [recentSearches, setRecentSearches] = useState([]);
  const [popularSearches] = useState([
    "blood report analysis",
    "cholesterol management",
    "metabolic health assessment",
    "stress management",
    "weight loss program",
    "digestive health",
    "sleep optimization",
    "inflammation reduction",
  ]);

  const [featuredContent] = useState([
    {
      id: 1,
      title: "Complete Blood Work Interpretation Guide",
      description:
        "Learn how to read and understand your lab results with our comprehensive guide written by Dr. Shaifali Gupta.",
      category: "Resources",
      url: "/downloads/blood-work-guide",
      icon: FileText,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      title: "Metabolic Health Assessment",
      description:
        "Take our comprehensive questionnaire to evaluate your metabolic health and get personalized recommendations.",
      category: "Assessments",
      url: "/assessments/metabolic-health",
      icon: Activity,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      title: "Sugar Code Program",
      description:
        "Our diabetes prevention and blood sugar optimization program for sustainable metabolic health.",
      category: "Programs",
      url: "/programs/sugar-code",
      icon: Book,
      gradient: "from-purple-500 to-pink-500",
    },
  ]);

  useEffect(() => {
    // Load recent searches from localStorage
    const stored = localStorage.getItem("lab2life_recent_searches");
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  const handleSearchResult = (result) => {
    // Add to recent searches
    const newSearch = {
      id: Date.now(),
      query: result.title,
      category: result.category,
      timestamp: new Date().toISOString(),
    };

    const updated = [
      newSearch,
      ...recentSearches.filter((s) => s.query !== result.title).slice(0, 4),
    ];
    setRecentSearches(updated);
    localStorage.setItem("lab2life_recent_searches", JSON.stringify(updated));
  };

  const handleQuickSearch = (query) => {
    // Trigger search in the SearchComponent
    const searchInput = document.querySelector('input[placeholder*="Search"]');
    if (searchInput) {
      searchInput.value = query;
      searchInput.focus();
      searchInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("lab2life_recent_searches");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Soma />
      <PageHeader />

      <div className="pt-32 pb-20">
        {/* Hero Search Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center mb-16">
          <div className="mb-8">
            <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200/50 text-purple-700 rounded-full text-base font-medium shadow-sm">
              <Search className="h-4 w-4 mr-2" />
              Search Lab2Life Knowledge Base
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-8 leading-tight">
            Find Your Path to
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Better Health
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Search through our programs, assessments, resources, and expert
            content to find exactly what you need for your health journey.
          </p>

          {/* Main Search */}
          <div className="max-w-2xl mx-auto mb-8">
            <SearchComponent
              className="w-full"
              onResultClick={handleSearchResult}
            />
          </div>

          {/* Quick Search Suggestions */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-sm text-gray-600 font-medium">
              Popular searches:
            </span>
            {popularSearches.slice(0, 4).map((search, index) => (
              <button
                key={index}
                onClick={() => handleQuickSearch(search)}
                className="px-4 py-2 bg-white/60 backdrop-blur-sm border border-purple-200/50 text-gray-700 rounded-full hover:bg-white/80 hover:border-purple-300 transition-all text-sm"
              >
                {search}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Featured Content */}
              <section>
                <h2 className="text-3xl font-light text-gray-900 mb-8">
                  Featured Content
                </h2>
                <div className="space-y-6">
                  {featuredContent.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <a
                        key={item.id}
                        href={item.url}
                        className="block bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-purple-100/50 hover:shadow-xl transition-all group"
                      >
                        <div className="flex items-start gap-6">
                          <div
                            className={`p-4 rounded-2xl bg-gradient-to-r ${item.gradient} group-hover:scale-110 transition-transform`}
                          >
                            <IconComponent className="h-8 w-8 text-white" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-3">
                              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                                {item.title}
                              </h3>
                              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                                {item.category}
                              </span>
                            </div>
                            <p className="text-gray-600 text-lg leading-relaxed mb-4">
                              {item.description}
                            </p>
                            <div className="flex items-center text-purple-600 font-medium group-hover:gap-3 transition-all">
                              <span>Learn more</span>
                              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </section>

              {/* Search Tips */}
              <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-purple-100/50">
                <h3 className="text-2xl font-light text-gray-900 mb-6">
                  Search Tips
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Search className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">
                          Use specific terms
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Search for "blood sugar" instead of just "sugar"
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Filter className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">
                          Filter by category
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Use the dropdown to narrow results
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Book className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">
                          Browse by topic
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Try "metabolic health" or "digestive wellness"
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <TrendingUp className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">
                          Popular searches
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Check out trending health topics
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      Recent Searches
                    </h3>
                    <button
                      onClick={clearRecentSearches}
                      className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-2">
                    {recentSearches.map((search) => (
                      <button
                        key={search.id}
                        onClick={() => handleQuickSearch(search.query)}
                        className="w-full text-left p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-gray-900 group-hover:text-purple-600 transition-colors">
                            {search.query}
                          </span>
                          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                            {search.category}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(search.timestamp).toLocaleDateString()}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Searches */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Popular Searches
                </h3>
                <div className="space-y-2">
                  {popularSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickSearch(search)}
                      className="w-full text-left p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors text-gray-700 hover:text-purple-600"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100/50">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Quick Links
                </h3>
                <div className="space-y-3">
                  <a
                    href="/programs"
                    className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors group"
                  >
                    <Book className="h-5 w-5 text-purple-500" />
                    <span className="text-gray-700 group-hover:text-purple-600 transition-colors">
                      All Programs
                    </span>
                  </a>

                  <a
                    href="/resources"
                    className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors group"
                  >
                    <FileText className="h-5 w-5 text-blue-500" />
                    <span className="text-gray-700 group-hover:text-purple-600 transition-colors">
                      Resources
                    </span>
                  </a>

                  <a
                    href="/assessments/metabolic-health"
                    className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors group"
                  >
                    <Activity className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700 group-hover:text-purple-600 transition-colors">
                      Take Assessment
                    </span>
                  </a>

                  <a
                    href="/get-in-touch"
                    className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors group"
                  >
                    <Users className="h-5 w-5 text-orange-500" />
                    <span className="text-gray-700 group-hover:text-purple-600 transition-colors">
                      Book Consultation
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PageFooter />
    </div>
  );
}
