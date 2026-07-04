"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function SomaCallout({ 
  message = "Hi! I'm Soma, your wellness guide. Click me for personalized insights! 🦋", 
  position = "floating",
  context = "general",
  showOnce = true 
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenSeen, setHasBeenSeen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storageKey = `soma-callout-${context}-seen`;
      const seen = localStorage.getItem(storageKey);
      
      if (!seen || !showOnce) {
        setTimeout(() => {
          setIsVisible(true);
        }, 2000); // Show after 2 seconds
        
        if (showOnce) {
          localStorage.setItem(storageKey, "true");
        }
      }
    }
  }, [context, showOnce]);

  const handleDismiss = () => {
    setIsVisible(false);
  };

  const handleSomaClick = () => {
    // Find and trigger click on main Soma butterfly
    const somaButton = document.querySelector('[title*="Soma"]');
    if (somaButton) {
      somaButton.click();
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  const baseClasses = "bg-gradient-to-r from-purple-100 to-pink-100 backdrop-blur-sm border-2 border-purple-200/70 rounded-2xl p-4 shadow-xl animate-gentle-slide-in";
  
  const positionClasses = {
    floating: "fixed bottom-24 left-6 z-30 max-w-xs",
    inline: "relative max-w-md mx-auto my-6",
    sidebar: "fixed top-1/2 left-4 transform -translate-y-1/2 z-30 max-w-xs"
  };

  return (
    <div className={`${baseClasses} ${positionClasses[position]}`}>
      {/* Animated butterfly indicator */}
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 animate-bounce">
          <svg viewBox="0 0 50 50" className="w-8 h-8">
            <path
              d="M 17.5 17.5 C 10 12.5, 7.5 15, 6 20 C 5 25, 7.5 30, 12.5 31 C 15 31.5, 17.5 29, 20 26 C 21 22.5, 20 19, 17.5 17.5 Z"
              fill="#A855F7"
              className="animate-pulse"
            />
            <path
              d="M 32.5 17.5 C 40 12.5, 42.5 15, 44 20 C 45 25, 42.5 30, 37.5 31 C 35 31.5, 32.5 29, 30 26 C 29 22.5, 30 19, 32.5 17.5 Z"
              fill="#A855F7"
              className="animate-pulse"
              style={{ animationDelay: "0.1s" }}
            />
            <ellipse cx="25" cy="25" rx="2" ry="12" fill="#7C3AED" />
          </svg>
        </div>
        
        <div className="flex-1">
          <p className="text-sm text-gray-700 font-medium leading-relaxed mb-3">
            {message}
          </p>
          
          <div className="flex gap-2">
            <button
              onClick={handleSomaClick}
              className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105"
            >
              Find Soma <ArrowRight className="h-3 w-3" />
            </button>
            <button
              onClick={handleDismiss}
              className="px-3 py-1.5 text-gray-500 hover:text-gray-700 transition-colors text-xs"
            >
              Later
            </button>
          </div>
        </div>
        
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
        >
          ×
        </button>
      </div>
      
      {/* Sparkle decoration */}
      <div className="absolute -top-1 -right-1 text-purple-400 animate-pulse">
        <Sparkles className="h-4 w-4" />
      </div>

      <style jsx>{`
        @keyframes gentle-slide-in {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }
        
        .animate-gentle-slide-in {
          animation: gentle-slide-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}