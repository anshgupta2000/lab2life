"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search,
  X,
  ExternalLink,
  Loader2,
  FileText,
  Activity,
  Book,
  Users,
} from "lucide-react";

export default function SearchComponent({
  className = "",
  onResultClick = () => {},
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  // Debounced search
  useEffect(() => {
    if (query.length >= 2) {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        performSearch();
      }, 300);
    } else {
      setResults(null);
      setError(null);
    }

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query]);

  // Handle clicks outside search
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen || !results) return;

      const allResults = getAllResults();

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < allResults.length - 1 ? prev + 1 : 0,
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : allResults.length - 1,
          );
          break;
        case "Enter":
          e.preventDefault();
          if (selectedIndex >= 0 && allResults[selectedIndex]) {
            handleResultClick(allResults[selectedIndex]);
          }
          break;
        case "Escape":
          e.preventDefault();
          setIsOpen(false);
          inputRef.current?.blur();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  const performSearch = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(query)}&category=all`,
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Search failed");
      }

      setResults(data);
      setSelectedIndex(-1);
    } catch (err) {
      console.error("Search error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getAllResults = () => {
    if (!results) return [];

    let allResults = [];
    Object.entries(results.results).forEach(([category, items]) => {
      if (Array.isArray(items)) {
        allResults = [...allResults, ...items];
      }
    });
    return allResults;
  };

  const handleResultClick = (result) => {
    onResultClick(result);
    setIsOpen(false);
    setQuery("");
    if (result.url) {
      window.location.href = result.url;
    }
  };

  const clearSearch = () => {
    setQuery("");
    setResults(null);
    setError(null);
    setSelectedIndex(-1);
  };

  const getCategoryIcon = (categoryName) => {
    const categories = [
      { label: "Programs", icon: Book },
      { label: "Assessments", icon: Activity },
      { label: "Resources", icon: FileText },
      { label: "Bookings", icon: Users },
    ];
    const category = categories.find((cat) => cat.label === categoryName);
    return category?.icon || FileText;
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <Search className="h-5 w-5" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder="Search programs, assessments, resources..."
          className="w-full pl-10 pr-12 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-500"
        />

        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (query.length >= 2 || loading) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-lg border border-purple-100/50 rounded-2xl shadow-2xl max-h-96 overflow-y-auto z-50">
          {loading && (
            <div className="p-6 text-center">
              <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-purple-500" />
              <p className="text-sm text-gray-600">Searching...</p>
            </div>
          )}

          {error && (
            <div className="p-6 text-center">
              <div className="text-red-500 text-sm bg-red-50 rounded-lg p-3">
                {error}
              </div>
            </div>
          )}

          {results && !loading && (
            <>
              {/* Search Summary */}
              <div className="p-4 border-b border-gray-100">
                <p className="text-sm text-gray-600">
                  Found <strong>{results.totalResults}</strong> results for "
                  {results.query}"
                </p>
              </div>

              {/* Results by Category */}
              {Object.entries(results.results).map(([categoryKey, items]) => {
                if (!Array.isArray(items) || items.length === 0) return null;

                const categoryLabel =
                  categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);
                const CategoryIcon = getCategoryIcon(categoryLabel);

                return (
                  <div
                    key={categoryKey}
                    className="border-b border-gray-100 last:border-0"
                  >
                    <div className="p-3 bg-gray-50">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <CategoryIcon className="h-4 w-4" />
                        {categoryLabel} ({items.length})
                      </div>
                    </div>

                    {items.map((item, index) => {
                      const globalIndex = getAllResults().findIndex(
                        (r) => r.id === item.id && r.category === item.category,
                      );
                      const isSelected = selectedIndex === globalIndex;

                      return (
                        <div
                          key={`${categoryKey}-${item.id}`}
                          onClick={() => handleResultClick(item)}
                          className={`p-4 cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-purple-50 border-l-4 border-purple-500"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-medium text-gray-900 truncate">
                                {item.title}
                              </h3>
                              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                {item.description}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                                  {item.category}
                                </span>
                                {item.url && (
                                  <ExternalLink className="h-3 w-3 text-gray-400" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}

              {results.totalResults === 0 && (
                <div className="p-6 text-center">
                  <Search className="h-8 w-8 mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-600">
                    No results found for "{results.query}"
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Try a different search term
                  </p>
                </div>
              )}

              {/* Keyboard Navigation Hint */}
              {results.totalResults > 0 && (
                <div className="p-3 bg-gray-50 text-xs text-gray-500 text-center">
                  Use ↑ ↓ to navigate, Enter to select, Esc to close
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
