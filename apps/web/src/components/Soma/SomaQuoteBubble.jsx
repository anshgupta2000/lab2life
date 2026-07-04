import { welcomeMessages } from "@/data/somaData";

export default function SomaQuoteBubble({
  showQuote,
  currentQuote,
  position,
  showWelcomeSequence,
  welcomeStep,
}) {
  if (!showQuote) return null;

  return (
    <div className="fixed z-50 pointer-events-none animate-gentle-appear">
      <div
        className={`bg-gradient-to-br from-white via-purple-50 to-amber-50 rounded-3xl shadow-2xl p-6 max-w-md transform -translate-x-1/2 -translate-y-full border-2 ${
          showWelcomeSequence ? "border-purple-300" : "border-purple-200/50"
        }`}
        style={{
          left: `${Math.min(
            Math.max(position.x + 40, 200),
            (typeof window !== "undefined" ? window.innerWidth : 1200) - 200,
          )}px`,
          top: `${Math.max(position.y - 20, 80)}px`,
        }}
      >
        <div className="text-sm text-gray-700 font-medium leading-relaxed mb-4">
          {currentQuote}
        </div>
        <div className="text-xs text-purple-600 font-bold flex items-center justify-between">
          <div className="flex items-center">
            <span>- Soma</span>
            <span className="ml-1 animate-pulse">🦋</span>
          </div>
          <div className="text-xs text-gray-400 italic">
            {showWelcomeSequence ? "Welcome" : "Wisdom"}
          </div>
        </div>

        <div
          className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0"
          style={{
            borderLeft: "15px solid transparent",
            borderRight: "15px solid transparent",
            borderTop: showWelcomeSequence
              ? "15px solid #DDD6FE"
              : "15px solid #F3E8FF",
          }}
        />

        {showWelcomeSequence && welcomeStep < welcomeMessages.length - 1 && (
          <div className="absolute -bottom-6 right-4 text-xs text-purple-500 animate-pulse">
            Click to continue →
          </div>
        )}
      </div>
    </div>
  );
}
