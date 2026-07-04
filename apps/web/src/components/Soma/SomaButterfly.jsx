export default function SomaButterfly({
  isHovered,
  isGlowing,
  showWelcomeSequence,
  wingsState = "normal",
}) {
  const getWingAnimationClass = () => {
    switch (wingsState) {
      case "excited":
        return "animate-wings-excited";
      case "caring":
        return "animate-wings-caring";
      case "celebrating":
        return "animate-wings-celebrating";
      default:
        return "";
    }
  };

  return (
    <div
      className={`relative w-12 h-12 transition-all duration-300 animate-flutter ${
        isHovered ? "w-14 h-14" : ""
      } ${isGlowing ? "animate-gentle-glow" : ""} ${
        showWelcomeSequence ? "animate-welcome-flutter" : ""
      }`}
      style={{ transform: "rotate(-12deg)" }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path
          d="M 35 35 
                 C 20 25, 15 30, 12 40
                 C 10 50, 15 60, 25 62
                 C 30 63, 35 58, 40 52
                 C 42 45, 40 38, 35 35 Z"
          fill="url(#gradient1)"
          className={`origin-center animate-wing-left ${getWingAnimationClass()}`}
        />

        <path
          d="M 65 35 
                 C 80 25, 85 30, 88 40
                 C 90 50, 85 60, 75 62
                 C 70 63, 65 58, 60 52
                 C 58 45, 60 38, 65 35 Z"
          fill="url(#gradient2)"
          className={`origin-center animate-wing-right ${getWingAnimationClass()}`}
        />

        <path
          d="M 38 65 
                 C 28 60, 22 65, 20 72
                 C 18 80, 22 85, 30 88
                 C 35 89, 40 85, 42 80
                 C 44 75, 42 68, 38 65 Z"
          fill="url(#gradient3)"
          className={`origin-center animate-wing-left-lower ${getWingAnimationClass()}`}
        />

        <path
          d="M 62 65 
                 C 72 60, 78 65, 80 72
                 C 82 80, 78 85, 70 88
                 C 65 89, 60 85, 58 80
                 C 56 75, 58 68, 62 65 Z"
          fill="url(#gradient4)"
          className={`origin-center animate-wing-right-lower ${getWingAnimationClass()}`}
        />

        <ellipse
          cx="50"
          cy="50"
          rx="4"
          ry="28"
          fill="url(#bodyGradient)"
          className="shadow-lg"
        />

        <line
          x1="47"
          y1="30"
          x2="43"
          y2="20"
          stroke="#6B46C1"
          strokeWidth="3"
          strokeLinecap="round"
          className="animate-antenna-left"
        />
        <line
          x1="53"
          y1="30"
          x2="57"
          y2="20"
          stroke="#6B46C1"
          strokeWidth="3"
          strokeLinecap="round"
          className="animate-antenna-right"
        />
        <circle
          cx="43"
          cy="20"
          r="3"
          fill="#F59E0B"
          className="animate-pulse"
        />
        <circle
          cx="57"
          cy="20"
          r="3"
          fill="#F59E0B"
          className="animate-pulse"
        />

        <circle cx="30" cy="40" r="5" fill="#FCD34D" opacity="0.9" />
        <circle cx="70" cy="40" r="5" fill="#FCD34D" opacity="0.9" />
        <circle cx="32" cy="75" r="3" fill="#FCD34D" opacity="0.9" />
        <circle cx="68" cy="75" r="3" fill="#FCD34D" opacity="0.9" />

        <circle cx="25" cy="32" r="2.5" fill="#FFFFFF" opacity="0.9" />
        <circle cx="75" cy="32" r="2.5" fill="#FFFFFF" opacity="0.9" />
        <circle cx="28" cy="50" r="2" fill="#FFFFFF" opacity="0.7" />
        <circle cx="72" cy="50" r="2" fill="#FFFFFF" opacity="0.7" />

        <circle
          cx="20"
          cy="42"
          r="1.5"
          fill="#A855F7"
          opacity="0.8"
          className="animate-twinkle"
        />
        <circle
          cx="80"
          cy="38"
          r="1.5"
          fill="#A855F7"
          opacity="0.8"
          className="animate-twinkle"
          style={{ animationDelay: "0.7s" }}
        />
        <circle
          cx="50"
          cy="20"
          r="1.2"
          fill="#F59E0B"
          opacity="0.9"
          className="animate-twinkle"
          style={{ animationDelay: "1.2s" }}
        />

        <defs>
          <radialGradient id="gradient1">
            <stop offset="0%" stopColor="#FEFCE8" />
            <stop offset="25%" stopColor="#FEF3C7" />
            <stop offset="50%" stopColor="#E9D5FF" />
            <stop offset="75%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#A855F7" />
          </radialGradient>
          <radialGradient id="gradient2">
            <stop offset="0%" stopColor="#FEFCE8" />
            <stop offset="25%" stopColor="#FEF3C7" />
            <stop offset="50%" stopColor="#E9D5FF" />
            <stop offset="75%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#A855F7" />
          </radialGradient>
          <radialGradient id="gradient3">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="30%" stopColor="#FEF3C7" />
            <stop offset="60%" stopColor="#FBBF24" />
            <stop offset="90%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </radialGradient>
          <radialGradient id="gradient4">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="30%" stopColor="#FEF3C7" />
            <stop offset="60%" stopColor="#FBBF24" />
            <stop offset="90%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </radialGradient>
          <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
