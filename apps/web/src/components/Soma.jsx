"use client";

import { useSoma } from "@/hooks/useSoma";
import SomaButterfly from "@/components/Soma/SomaButterfly";
import SomaQuoteBubble from "@/components/Soma/SomaQuoteBubble";
import SomaAnimations from "@/components/Soma/SomaAnimations";

export default function Soma() {
  const {
    showQuote,
    currentQuote,
    position,
    isGlowing,
    showWelcomeSequence,
    welcomeStep,
    isMinimized,
    showAchievement,
    currentAchievement,
    setIsHovered,
    setIsGlowing,
    handleSomaClick,
    handleMinimize,
    handleRestore,
  } = useSoma();

  // Don't render anything if minimized
  if (isMinimized) {
    return (
      <div
        className="fixed bottom-4 right-4 z-40 cursor-pointer group"
        onClick={handleRestore}
        title="Restore Soma - Your wellness guide"
      >
        <div className="bg-violet-500/90 backdrop-blur-sm rounded-full p-3 hover:bg-violet-600/90 transition-all duration-300 hover:scale-110 shadow-lg border border-violet-300/30">
          <div className="w-6 h-6 text-white flex items-center justify-center">
            <span className="text-lg">🦋</span>
          </div>
        </div>
        <div className="absolute -top-12 right-0 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Click to restore Soma
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Main Soma Butterfly */}
      <div
        className={`fixed z-40 cursor-pointer transition-all duration-[3000ms] ease-in-out hover:scale-110 group ${
          isGlowing ? "animate-pulse" : ""
        } ${showWelcomeSequence ? "animate-welcome-bounce" : ""}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transition:
            "left 3s cubic-bezier(0.4, 0, 0.2, 1), top 3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s",
          filter: isGlowing
            ? "drop-shadow(0 0 25px rgba(139, 92, 246, 0.8))"
            : "drop-shadow(0 4px 15px rgba(0, 0, 0, 0.2))",
        }}
        onClick={handleSomaClick}
        onMouseEnter={() => {
          setIsHovered(true);
          setIsGlowing(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setIsGlowing(false);
        }}
        title="Soma - Your wellness guide"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleSomaClick();
          }
        }}
        aria-label="Click Soma for wellness guidance and tips"
      >
        <SomaButterfly
          isGlowing={isGlowing}
          showWelcomeSequence={showWelcomeSequence}
        />

        {/* Minimize button - only shown on hover after welcome sequence */}
        {!showWelcomeSequence && (
          <button
            className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600/80 hover:bg-gray-700/90 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center z-10"
            onClick={(e) => {
              e.stopPropagation();
              handleMinimize();
            }}
            title="Minimize Soma"
            aria-label="Minimize Soma wellness guide"
          >
            ×
          </button>
        )}
      </div>

      {/* Enhanced Quote Bubble */}
      <SomaQuoteBubble
        showQuote={showQuote}
        currentQuote={currentQuote}
        position={position}
        showWelcomeSequence={showWelcomeSequence}
        welcomeStep={welcomeStep}
      />

      {/* Achievement Notification */}
      {showAchievement && (
        <div
          className="fixed z-50 transform transition-all duration-500 ease-out"
          style={{
            left: `${Math.max(20, position.x - 100)}px`,
            top: `${position.y + 100}px`,
          }}
        >
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-3 rounded-lg shadow-xl border border-yellow-300/30 backdrop-blur-sm animate-bounce">
            <div className="text-sm font-medium">{currentAchievement}</div>
          </div>
        </div>
      )}

      <SomaAnimations />
    </>
  );
}
