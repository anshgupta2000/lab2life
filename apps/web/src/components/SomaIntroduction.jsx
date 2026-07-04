"use client";

import { useState, useEffect } from "react";
import { Sparkles, Heart } from "lucide-react";

export default function SomaIntroduction() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Check if this is user's first visit to homepage
    if (typeof window !== "undefined") {
      const hasSeenSomaIntro = localStorage.getItem("soma-hero-intro-seen");
      if (!hasSeenSomaIntro) {
        setTimeout(() => {
          setIsVisible(true);
        }, 3000); // Show after 3 seconds on homepage
      }
    }
  }, []);

  const introSteps = [
    {
      title: "Meet Soma 🦋",
      message: "Your gentle wellness guide is here to support your transformation journey",
      animation: "animate-bounce"
    },
    {
      title: "Personal Guide 💚",
      message: "I'll provide contextual insights and encouragement as you explore Lab2Life",
      animation: "animate-pulse"
    },
    {
      title: "Always Here ✨",
      message: "Click me anywhere on the site for wellness wisdom and guidance!",
      animation: "animate-pulse"
    }
  ];

  const handleNext = () => {
    if (currentStep < introSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsVisible(false);
      localStorage.setItem("soma-hero-intro-seen", "true");
    }
  };

  const handleSkip = () => {
    setIsVisible(false);
    localStorage.setItem("soma-hero-intro-seen", "true");
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-white via-purple-50 to-pink-50 rounded-3xl p-8 max-w-md mx-4 shadow-2xl border-2 border-purple-200/50 animate-gentle-appear">
        {/* Soma Butterfly Animation */}
        <div className="text-center mb-6">
          <div className={`inline-block ${introSteps[currentStep].animation}`}>
            <svg viewBox="0 0 100 100" className="w-24 h-24 mx-auto">
              {/* Simplified Soma butterfly for intro */}
              <path
                d="M 35 35 C 20 25, 15 30, 12 40 C 10 50, 15 60, 25 62 C 30 63, 35 58, 40 52 C 42 45, 40 38, 35 35 Z"
                fill="url(#introGradient1)"
                className="animate-wing-flutter"
              />
              <path
                d="M 65 35 C 80 25, 85 30, 88 40 C 90 50, 85 60, 75 62 C 70 63, 65 58, 60 52 C 58 45, 60 38, 65 35 Z"
                fill="url(#introGradient1)"
                className="animate-wing-flutter"
                style={{ animationDelay: "0.1s" }}
              />
              <path
                d="M 38 65 C 28 60, 22 65, 20 72 C 18 80, 22 85, 30 88 C 35 89, 40 85, 42 80 C 44 75, 42 68, 38 65 Z"
                fill="url(#introGradient2)"
                className="animate-wing-flutter"
                style={{ animationDelay: "0.05s" }}
              />
              <path
                d="M 62 65 C 72 60, 78 65, 80 72 C 82 80, 78 85, 70 88 C 65 89, 60 85, 58 80 C 56 75, 58 68, 62 65 Z"
                fill="url(#introGradient2)"
                className="animate-wing-flutter"
                style={{ animationDelay: "0.15s" }}
              />
              <ellipse cx="50" cy="50" rx="4" ry="25" fill="#7C3AED" />
              <circle cx="45" cy="25" r="2" fill="#F59E0B" className="animate-pulse" />
              <circle cx="55" cy="25" r="2" fill="#F59E0B" className="animate-pulse" />
              
              <defs>
                <radialGradient id="introGradient1">
                  <stop offset="0%" stopColor="#FEF3C7" />
                  <stop offset="50%" stopColor="#E9D5FF" />
                  <stop offset="100%" stopColor="#A855F7" />
                </radialGradient>
                <radialGradient id="introGradient2">
                  <stop offset="0%" stopColor="#FFFBEB" />
                  <stop offset="50%" stopColor="#FEF3C7" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-3 flex items-center justify-center gap-2">
            <Sparkles className="h-6 w-6 text-purple-500" />
            {introSteps[currentStep].title}
          </h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            {introSteps[currentStep].message}
          </p>

          {/* Progress indicators */}
          <div className="flex justify-center space-x-2 mb-6">
            {introSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index <= currentStep ? 'bg-purple-500' : 'bg-purple-200'
                }`}
              />
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={handleSkip}
              className="px-4 py-2 text-gray-500 hover:text-gray-700 transition-colors text-sm"
            >
              Skip Introduction
            </button>
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium flex items-center gap-2"
            >
              {currentStep < introSteps.length - 1 ? (
                <>Next <Sparkles className="h-4 w-4" /></>
              ) : (
                <>Start Journey <Heart className="h-4 w-4" /></>
              )}
            </button>
          </div>

          {/* Gentle note */}
          <p className="text-xs text-gray-500 mt-4 italic">
            You can always click Soma (the butterfly) for guidance throughout your visit
          </p>
        </div>
      </div>

      {/* Enhanced animations for intro */}
      <style jsx global>{`
        @keyframes wing-flutter {
          0%, 100% { transform: rotateY(0deg) rotateX(0deg); }
          50% { transform: rotateY(-30deg) rotateX(-10deg); }
        }
        
        @keyframes gentle-appear {
          0% { opacity: 0; transform: scale(0.9) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0px); }
        }
        
        .animate-wing-flutter {
          animation: wing-flutter 1.5s ease-in-out infinite;
        }
        
        .animate-gentle-appear {
          animation: gentle-appear 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}