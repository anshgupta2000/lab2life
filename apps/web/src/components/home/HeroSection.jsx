import {
  Award,
  CheckCircle,
  ArrowRight,
  Users,
  Star,
  Brain,
  Clock,
  Target,
} from "lucide-react";
import { useState, useEffect } from "react";
import BrandName from "../BrandName";
import {
  useParallaxBackground,
  useRevealOnScroll,
} from "../../hooks/useParallax";

export default function HeroSection() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Parallax effects
  const backgroundOffset = useParallaxBackground(0.3);
  const { elementRef: heroRef, isVisible: heroVisible } =
    useRevealOnScroll(0.1);
  const { elementRef: titleRef, isVisible: titleVisible } =
    useRevealOnScroll(0.2);
  const { elementRef: subtitleRef, isVisible: subtitleVisible } =
    useRevealOnScroll(0.3);

  // Check if mobile on mount
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const healthIQQuestions = [
    {
      question:
        "What's the most important factor in preventing chronic disease?",
      options: ["Genetics", "Lifestyle choices", "Age", "Environment"],
      correct: 1,
      explanation:
        "Research shows lifestyle choices account for 80% of chronic disease prevention!",
    },
    {
      question:
        "How many minutes of moderate exercise do adults need per week?",
      options: ["75 minutes", "100 minutes", "150 minutes", "200 minutes"],
      correct: 2,
      explanation:
        "150 minutes of moderate exercise per week (30 minutes, 5 days) is recommended for optimal health!",
    },
    {
      question: "What percentage of your immune system is in your gut?",
      options: ["30%", "50%", "70%", "90%"],
      correct: 2,
      explanation:
        "About 70% of your immune system resides in your gut - gut health is crucial!",
    },
  ];

  const handleQuizStart = () => {
    setShowQuiz(true);
    setCurrentQuestion(0);
    setScore(0);
    setQuizCompleted(false);
    setSelectedAnswer(null);
  };

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    if (answerIndex === healthIQQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < healthIQQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setQuizCompleted(true);
      }
    }, 1500);
  };

  const getScoreMessage = () => {
    if (score === 3) return "Health Guru! 🌟";
    if (score === 2) return "Health Enthusiast! 💪";
    if (score === 1) return "Health Learner! 📚";
    return "Health Explorer! 🌱";
  };

  // Structured Data for Hero Section
  useEffect(() => {
    const heroStructuredData = {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: "Lab2Life Health Transformation Introduction",
      description:
        "Expert-led health programs that bridge the gap between lab results and lifestyle transformation",
      thumbnailUrl:
        "https://ucarecdn.com/f5c2c1e8-4d3b-4c8a-9e2f-1a2b3c4d5e6f/-/format/auto/",
      uploadDate: "2024-01-01T00:00:00Z",
      duration: "PT30S",
      contentUrl: "https://ucarecdn.com/lab-lifestyle-hero-video.mp4",
      embedUrl: "https://lab2life.com",
      publisher: {
        "@type": "Organization",
        name: "Lab2Life",
        logo: "https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/",
      },
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "hero-structured-data";
    script.textContent = JSON.stringify(heroStructuredData);

    // Remove existing script if present
    const existing = document.getElementById("hero-structured-data");
    if (existing) existing.remove();

    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById("hero-structured-data");
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="pt-12 md:pt-32 pb-6 md:pb-8 px-3 sm:px-6 relative overflow-hidden min-h-screen flex items-center"
      data-section="hero"
    >
      {/* Enhanced Background Video with Better Fallbacks and Parallax */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Video Background - Hidden on mobile for performance */}
        {!isMobile && (
          <div
            className="absolute inset-0"
            style={{ transform: `translateY(${backgroundOffset * 0.2}px)` }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                videoLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoadedData={() => setVideoLoaded(true)}
              onError={() => setVideoLoaded(false)}
              poster="https://ucarecdn.com/f5c2c1e8-4d3b-4c8a-9e2f-1a2b3c4d5e6f/-/format/auto/"
            >
              <source
                src="https://ucarecdn.com/lab-lifestyle-hero-video.mp4"
                type="video/mp4"
              />
            </video>
          </div>
        )}

        {/* Enhanced Fallback Background - Always visible on mobile with Parallax */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-blue-100 via-teal-50 to-cyan-50 ${
            isMobile || !videoLoaded ? "opacity-100" : "opacity-0"
          } transition-opacity duration-1000`}
          style={{
            transform: `translateY(${backgroundOffset * 0.3}px)`,
            backgroundImage: isMobile
              ? `linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(20, 184, 166, 0.1) 35%, rgba(6, 182, 212, 0.1) 100%), 
               url('https://ucarecdn.com/f5c2c1e8-4d3b-4c8a-9e2f-1a2b3c4d5e6f/-/format/auto/')`
              : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        {/* Enhanced Video Overlay for Better Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/75 to-white/90 backdrop-blur-[0.5px]"></div>
      </div>

      {/* Parallax Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-10">
        <div
          className="absolute top-10 md:top-20 left-5 md:left-10 w-32 md:w-72 h-32 md:h-72 bg-gradient-to-r from-teal-200/20 to-cyan-200/20 rounded-full blur-3xl"
          style={{
            transform: `translateY(${backgroundOffset * 0.4}px) translateX(${backgroundOffset * 0.1}px)`,
          }}
        ></div>
        <div
          className="absolute bottom-10 md:bottom-20 right-5 md:right-10 w-40 md:w-96 h-40 md:h-96 bg-gradient-to-r from-blue-200/15 to-teal-200/15 rounded-full blur-3xl"
          style={{
            transform: `translateY(${backgroundOffset * -0.5}px) translateX(${backgroundOffset * -0.1}px)`,
          }}
        ></div>

        {/* Additional Parallax Elements */}
        <div
          className="absolute top-1/3 left-1/4 w-24 md:w-32 h-24 md:h-32 bg-gradient-to-br from-cyan-200/20 to-blue-200/20 rounded-full blur-2xl"
          style={{
            transform: `translateY(${backgroundOffset * 0.6}px) rotate(${backgroundOffset * 0.1}deg)`,
          }}
        ></div>
        <div
          className="absolute bottom-1/3 right-1/4 w-28 md:w-40 h-28 md:h-40 bg-gradient-to-br from-teal-200/15 to-cyan-200/15 rounded-full blur-2xl"
          style={{
            transform: `translateY(${backgroundOffset * -0.4}px) rotate(${backgroundOffset * -0.1}deg)`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-20 w-full">
        <div className="text-center">
          {/* LAB2LIFE Branding - Mobile Optimized with Reveal Animation */}
          <div
            ref={titleRef}
            className={`mb-4 md:mb-8 transition-all duration-1000 ease-out ${
              titleVisible
                ? "opacity-100 transform translate-y-0"
                : "opacity-0 transform translate-y-8"
            }`}
          >
            <BrandName
              size={isMobile ? "medium" : "xlarge"}
              className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 tracking-wider drop-shadow-sm"
            />
          </div>

          {/* Main Headline - Mobile Optimized with Reveal Animation */}
          <div
            className={`transition-all duration-1000 ease-out delay-300 ${
              titleVisible
                ? "opacity-100 transform translate-y-0"
                : "opacity-0 transform translate-y-8"
            }`}
          >
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-light text-gray-900 mb-3 md:mb-6 leading-tight drop-shadow-sm px-1">
              Transform{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 font-medium drop-shadow-sm">
                Woe to WOW
              </span>
            </h1>
          </div>

          {/* Subtitle - Mobile Optimized with Reveal Animation */}
          <div
            ref={subtitleRef}
            className={`transition-all duration-1000 ease-out delay-400 ${
              subtitleVisible
                ? "opacity-100 transform translate-y-0"
                : "opacity-0 transform translate-y-8"
            }`}
          >
            <p className="text-base sm:text-lg md:text-2xl text-gray-600 mb-3 md:mb-6 font-light italic drop-shadow-sm px-2">
              Lifestyle Medicine for Disease Reversal and Lasting Wellness
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-500 mb-4 md:mb-8 font-light drop-shadow-sm px-2">
              Where science meets spirituality for lasting wellness
            </p>
          </div>

          {/* Enhanced Value Proposition - Mobile Stack with Reveal Animation */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 md:gap-6 mb-6 md:mb-10 text-gray-700 px-2 transition-all duration-1000 ease-out delay-500 ${
              subtitleVisible
                ? "opacity-100 transform translate-y-0"
                : "opacity-0 transform translate-y-8"
            }`}
          >
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-2 rounded-full border border-teal-100/50 shadow-lg text-xs sm:text-sm md:text-base w-full sm:w-auto justify-center">
              <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 flex-shrink-0" />
              <span className="font-semibold whitespace-nowrap">
                Board-certified doctors
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-2 rounded-full border border-teal-100/50 shadow-lg text-xs sm:text-sm md:text-base w-full sm:w-auto justify-center">
              <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 flex-shrink-0" />
              <span className="font-semibold whitespace-nowrap">
                Lab-to-lifestyle plans
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-2 rounded-full border border-teal-100/50 shadow-lg text-xs sm:text-sm md:text-base w-full sm:w-auto justify-center">
              <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 flex-shrink-0" />
              <span className="font-semibold whitespace-nowrap">
                Lasting results
              </span>
            </div>
          </div>

          {/* LIFE Protocol Introduction - Enhanced with improved visual design */}
          <div
            className={`max-w-4xl mx-auto mb-6 md:mb-12 px-2 transition-all duration-1000 ease-out delay-550 ${
              subtitleVisible
                ? "opacity-100 transform translate-y-0"
                : "opacity-0 transform translate-y-8"
            }`}
          >
            <div className="bg-gradient-to-br from-white/90 via-white/85 to-white/80 backdrop-blur-lg rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-10 border border-white/60 shadow-2xl">
              <div className="text-center">
                {/* Simplified introduction */}
                <div className="mb-6 md:mb-8">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
                    Introducing the{" "}
                    <span className="bg-gradient-to-r from-purple-600 via-teal-600 via-cyan-600 to-blue-600 text-transparent bg-clip-text font-bold">
                      LIFE Protocol
                    </span>
                  </h3>
                  <p className="text-base md:text-lg text-gray-600">
                    Your foundation for lasting wellness
                  </p>
                </div>

                {/* Improved LIFE Acronym - Mobile Optimized */}
                <div className="mb-6 md:mb-8">
                  {/* Mobile: Stack LIFE letters vertically, Desktop: Horizontal */}
                  <div className="block md:hidden space-y-4 mb-6">
                    {/* Mobile Layout - Stacked */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl font-black text-teal-600 drop-shadow-md">
                          L
                        </div>
                        <div className="text-left">
                          <div className="text-xs font-bold text-teal-700 tracking-wider">
                            LIFESTYLE
                          </div>
                          <div className="text-xs font-bold text-teal-700 tracking-wider">
                            HABITS
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-4xl font-black text-cyan-600 drop-shadow-md">
                          I
                        </div>
                        <div className="text-left">
                          <div className="text-xs font-bold text-cyan-700 tracking-wider">
                            INNER
                          </div>
                          <div className="text-xs font-bold text-cyan-700 tracking-wider">
                            BALANCE
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-4xl font-black text-blue-600 drop-shadow-md">
                          F
                        </div>
                        <div className="text-left">
                          <div className="text-xs font-bold text-blue-700 tracking-wider">
                            FOOD AS
                          </div>
                          <div className="text-xs font-bold text-blue-700 tracking-wider">
                            MEDICINE
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-4xl font-black text-blue-700 drop-shadow-md">
                          E
                        </div>
                        <div className="text-left">
                          <div className="text-xs font-bold text-blue-800 tracking-wider">
                            EXERCISE
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Layout - Horizontal with connectors */}
                  <div className="hidden md:flex items-center justify-center gap-4 md:gap-6 mb-6">
                    <div className="text-center group">
                      <div className="text-5xl md:text-7xl font-black text-teal-600 drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                        L
                      </div>
                      <div className="text-xs md:text-sm font-bold text-teal-700 mt-2 tracking-wider">
                        LIFESTYLE HABITS
                      </div>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full mb-2"></div>
                      <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-teal-300 to-teal-400"></div>
                      <div className="w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full mt-2"></div>
                    </div>

                    <div className="text-center group">
                      <div className="text-5xl md:text-7xl font-black text-cyan-600 drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                        I
                      </div>
                      <div className="text-xs md:text-sm font-bold text-cyan-700 mt-2 tracking-wider">
                        INNER BALANCE
                      </div>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full mb-2"></div>
                      <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-cyan-300 to-cyan-400"></div>
                      <div className="w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full mt-2"></div>
                    </div>

                    <div className="text-center group">
                      <div className="text-5xl md:text-7xl font-black text-blue-600 drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                        F
                      </div>
                      <div className="text-xs md:text-sm font-bold text-blue-700 mt-2 tracking-wider">
                        FOOD AS MEDICINE
                      </div>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full mb-2"></div>
                      <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-blue-300 to-blue-400"></div>
                      <div className="w-3 h-3 md:w-4 md:h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mt-2"></div>
                    </div>

                    <div className="text-center group">
                      <div className="text-5xl md:text-7xl font-black text-blue-700 drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                        E
                      </div>
                      <div className="text-xs md:text-sm font-bold text-blue-800 mt-2 tracking-wider">
                        EXERCISE
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced tagline with better contrast and typography */}
                <div className="bg-gradient-to-r from-gray-50 to-white border-2 border-gray-200/50 rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 shadow-inner">
                  <div className="text-center">
                    <p className="text-base sm:text-lg md:text-2xl font-semibold text-gray-800 mb-3">
                      <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700 text-transparent bg-clip-text">
                        LIFE = Lifestyle Habits • Inner Balance • Food as
                        Medicine • Exercise
                      </span>
                    </p>
                    <p className="text-sm sm:text-base md:text-xl text-gray-600 font-medium italic mb-4 md:mb-6">
                      Four essential pillars to reverse disease and reclaim
                      vibrant wellness.
                    </p>

                    {/* Explore LIFE Protocol Button */}
                    <a
                      href="/programs"
                      className="inline-flex items-center gap-2 px-4 sm:px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white rounded-full hover:from-teal-700 hover:via-cyan-700 hover:to-blue-700 transition-all hover:scale-105 font-semibold text-sm sm:text-base md:text-lg shadow-xl group w-full sm:w-auto justify-center"
                    >
                      Explore the LIFE Protocol
                      <ArrowRight className="h-4 md:h-5 w-4 md:w-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Health IQ Quiz Section - Mobile Optimized with Reveal Animation */}
          <div
            className={`max-w-2xl mx-auto mb-6 md:mb-10 px-2 transition-all duration-1000 ease-out delay-600 ${
              heroVisible
                ? "opacity-100 transform translate-y-0"
                : "opacity-0 transform translate-y-8"
            }`}
          >
            {!showQuiz ? (
              <div className="bg-white/95 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border border-blue-200/50 shadow-2xl">
                <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4">
                  <Brain className="h-5 sm:h-6 md:h-8 w-5 sm:w-6 md:w-8 text-blue-600 animate-pulse" />
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                    Test Your Health IQ
                  </h3>
                  <Target className="h-4 sm:h-5 md:h-6 w-4 sm:w-5 md:w-6 text-blue-600" />
                </div>
                <p className="text-gray-600 mb-4 md:mb-6 text-sm sm:text-base md:text-lg text-center">
                  Discover how much you know about optimal health in just 3
                  quick questions!
                </p>
                <button
                  onClick={handleQuizStart}
                  className="px-4 sm:px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-semibold text-sm sm:text-base md:text-lg shadow-xl flex items-center justify-center gap-2 mx-auto w-full"
                >
                  <Brain className="h-4 md:h-5 w-4 md:w-5" />
                  Start Quiz
                  <ArrowRight className="h-4 md:h-5 w-4 md:w-5" />
                </button>
              </div>
            ) : quizCompleted ? (
              <div className="bg-white/95 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border border-green-200/50 shadow-2xl">
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl md:text-6xl mb-4">
                    {score === 3 ? "🏆" : score >= 2 ? "🌟" : "🌱"}
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {getScoreMessage()}
                  </h3>
                  <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-4">
                    You scored {score} out of {healthIQQuestions.length}
                  </p>
                  <p className="text-gray-600 mb-4 md:mb-6 text-sm sm:text-base md:text-lg">
                    Ready to take your health knowledge to the next level?
                  </p>
                  <div className="flex flex-col gap-3 justify-center">
                    <a
                      href="/assessments/metabolic-health"
                      className="px-4 sm:px-6 md:px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-semibold text-sm sm:text-base w-full text-center"
                    >
                      Take Full Assessment
                    </a>
                    <button
                      onClick={handleQuizStart}
                      className="px-4 sm:px-6 md:px-8 py-3 border-2 border-teal-200 bg-white/90 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-300 transition-all font-semibold text-sm sm:text-base w-full"
                    >
                      Retake Quiz
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/95 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border border-blue-200/50 shadow-2xl">
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 md:h-3 mb-4 md:mb-6">
                  <div
                    className="bg-gradient-to-r from-teal-500 to-cyan-500 h-2 md:h-3 rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${((currentQuestion + 1) / healthIQQuestions.length) * 100}%`,
                    }}
                  ></div>
                </div>

                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <span className="text-xs sm:text-sm text-gray-500">
                    Question {currentQuestion + 1} of {healthIQQuestions.length}
                  </span>
                  <div className="flex items-center gap-1 text-blue-600">
                    <Clock className="h-3 sm:h-4 w-3 sm:w-4" />
                    <span className="text-xs sm:text-sm">30s</span>
                  </div>
                </div>

                <h4 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6 text-center">
                  {healthIQQuestions[currentQuestion].question}
                </h4>

                <div className="grid grid-cols-1 gap-2 sm:gap-3">
                  {healthIQQuestions[currentQuestion].options.map(
                    (option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={selectedAnswer !== null}
                        className={`p-3 md:p-4 rounded-xl md:rounded-2xl border-2 transition-all font-medium text-left text-sm sm:text-base ${
                          selectedAnswer === null
                            ? "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50"
                            : selectedAnswer === index
                              ? index ===
                                healthIQQuestions[currentQuestion].correct
                                ? "border-green-500 bg-green-50 text-green-700"
                                : "border-red-500 bg-red-50 text-red-700"
                              : index ===
                                  healthIQQuestions[currentQuestion].correct
                                ? "border-green-500 bg-green-50 text-green-700"
                                : "border-gray-200 bg-gray-50 text-gray-500"
                        }`}
                      >
                        <span className="font-semibold mr-2 sm:mr-3">
                          {String.fromCharCode(65 + index)}.
                        </span>
                        {option}
                      </button>
                    ),
                  )}
                </div>

                {selectedAnswer !== null && (
                  <div className="mt-4 md:mt-6 p-3 md:p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <p className="text-blue-700 text-center text-xs sm:text-sm md:text-base">
                      💡 {healthIQQuestions[currentQuestion].explanation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
