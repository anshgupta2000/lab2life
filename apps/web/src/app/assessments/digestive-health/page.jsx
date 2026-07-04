"use client";

import { useState } from "react";
import {
  Phone,
  Menu,
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Activity,
  Heart,
  Brain,
  Shield,
  Award,
  Clock,
  Users,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";

export default function DigestiveHealthAssessment() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  const questions = [
    {
      id: 1,
      question: "How often do you experience bloating or gas after meals?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely (once a week)", value: 3 },
        { text: "Sometimes (2-3 times a week)", value: 2 },
        { text: "Often (4-5 times a week)", value: 1 },
        { text: "Daily or after most meals", value: 0 },
      ],
    },
    {
      id: 2,
      question: "How regular are your bowel movements?",
      options: [
        { text: "Daily, consistent timing", value: 4 },
        { text: "Most days, generally regular", value: 3 },
        { text: "Every 2-3 days", value: 2 },
        { text: "Less than 3 times per week", value: 1 },
        { text: "Very irregular or constipated", value: 0 },
      ],
    },
    {
      id: 3,
      question: "How often do you experience heartburn or acid reflux?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely (once a month)", value: 3 },
        { text: "Sometimes (once a week)", value: 2 },
        { text: "Often (several times a week)", value: 1 },
        { text: "Daily or after most meals", value: 0 },
      ],
    },
    {
      id: 4,
      question: "How often do you experience stomach pain or cramping?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes (1-2 times per week)", value: 2 },
        { text: "Often (3-5 times per week)", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 5,
      question: "How much water do you drink per day?",
      options: [
        { text: "8+ glasses (64+ oz)", value: 4 },
        { text: "6-7 glasses (48-56 oz)", value: 3 },
        { text: "4-5 glasses (32-40 oz)", value: 2 },
        { text: "2-3 glasses (16-24 oz)", value: 1 },
        { text: "Less than 2 glasses", value: 0 },
      ],
    },
    {
      id: 6,
      question:
        "How many servings of fiber-rich foods do you eat daily (fruits, vegetables, whole grains)?",
      options: [
        { text: "7+ servings", value: 4 },
        { text: "5-6 servings", value: 3 },
        { text: "3-4 servings", value: 2 },
        { text: "1-2 servings", value: 1 },
        { text: "Less than 1 serving", value: 0 },
      ],
    },
    {
      id: 7,
      question: "How often do you eat processed or fast foods?",
      options: [
        { text: "Rarely (less than once a week)", value: 4 },
        { text: "Sometimes (1-2 times a week)", value: 3 },
        { text: "Moderately (3-4 times a week)", value: 2 },
        { text: "Often (5-6 times a week)", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 8,
      question: "How do you handle stress in your daily life?",
      options: [
        { text: "Very well, multiple healthy coping strategies", value: 4 },
        { text: "Well, some good coping strategies", value: 3 },
        { text: "Moderately, occasional stress overwhelm", value: 2 },
        { text: "Poorly, stress often affects me", value: 1 },
        { text: "Very poorly, constantly stressed", value: 0 },
      ],
    },
    {
      id: 9,
      question: "How often do you experience nausea or indigestion?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes (1-2 times per week)", value: 2 },
        { text: "Often (3-5 times per week)", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 10,
      question: "How well do you chew your food before swallowing?",
      options: [
        { text: "Very thoroughly, take time with meals", value: 4 },
        { text: "Well, generally chew properly", value: 3 },
        { text: "Moderately, sometimes rush", value: 2 },
        { text: "Poorly, often eat quickly", value: 1 },
        { text: "Very poorly, barely chew food", value: 0 },
      ],
    },
    {
      id: 11,
      question:
        "How often do you eat fermented foods (yogurt, kefir, sauerkraut, kimchi)?",
      options: [
        { text: "Daily", value: 4 },
        { text: "Several times per week", value: 3 },
        { text: "Once or twice per week", value: 2 },
        { text: "Occasionally", value: 1 },
        { text: "Never", value: 0 },
      ],
    },
    {
      id: 12,
      question:
        "How often do you take antibiotics or medications that affect digestion?",
      options: [
        { text: "Never or very rarely", value: 4 },
        { text: "Once or twice per year", value: 3 },
        { text: "Several times per year", value: 2 },
        { text: "Monthly or more often", value: 1 },
        { text: "Currently on medications daily", value: 0 },
      ],
    },
    {
      id: 13,
      question:
        "How often do you experience food sensitivities or intolerances?",
      options: [
        { text: "Never, no known food issues", value: 4 },
        { text: "Rarely, very few foods bother me", value: 3 },
        { text: "Sometimes, some foods cause issues", value: 2 },
        { text: "Often, many foods cause problems", value: 1 },
        { text: "Daily, severe food sensitivities", value: 0 },
      ],
    },
    {
      id: 14,
      question: "How much alcohol do you consume per week?",
      options: [
        { text: "None", value: 4 },
        { text: "1-2 drinks per week", value: 3 },
        { text: "3-5 drinks per week", value: 2 },
        { text: "6-10 drinks per week", value: 1 },
        { text: "More than 10 drinks per week", value: 0 },
      ],
    },
    {
      id: 15,
      question: "How often do you experience diarrhea or loose stools?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely (once a month)", value: 3 },
        { text: "Sometimes (once a week)", value: 2 },
        { text: "Often (several times a week)", value: 1 },
        { text: "Daily or very frequently", value: 0 },
      ],
    },
    {
      id: 16,
      question: "How would you rate your energy levels after eating?",
      options: [
        { text: "High energy, feel great after meals", value: 4 },
        { text: "Good energy, slight satisfaction", value: 3 },
        { text: "Moderate energy, sometimes tired", value: 2 },
        { text: "Low energy, often tired after meals", value: 1 },
        { text: "Very low energy, always sluggish", value: 0 },
      ],
    },
    {
      id: 17,
      question:
        "How often do you eat late at night (within 3 hours of bedtime)?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely (once a week)", value: 3 },
        { text: "Sometimes (2-3 times a week)", value: 2 },
        { text: "Often (4-5 times a week)", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 18,
      question: "How often do you take probiotics or digestive enzymes?",
      options: [
        { text: "Daily, consistent supplementation", value: 4 },
        { text: "Most days", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Rarely", value: 1 },
        { text: "Never", value: 0 },
      ],
    },
    {
      id: 19,
      question:
        "How well do you sleep, and does poor sleep affect your digestion?",
      options: [
        { text: "Sleep great, no impact on digestion", value: 4 },
        { text: "Sleep well, minimal impact", value: 3 },
        { text: "Fair sleep, some digestive impact", value: 2 },
        { text: "Poor sleep, significant digestive impact", value: 1 },
        { text: "Very poor sleep, severe digestive issues", value: 0 },
      ],
    },
    {
      id: 20,
      question: "How motivated are you to improve your digestive health?",
      options: [
        { text: "Very motivated, ready to make changes now", value: 4 },
        { text: "Motivated, planning to improve", value: 3 },
        { text: "Somewhat motivated", value: 2 },
        { text: "Low motivation", value: 1 },
        { text: "Not motivated to change", value: 0 },
      ],
    },
  ];

  const handleAnswer = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: value,
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = async () => {
    const score = Object.values(answers).reduce((sum, value) => sum + value, 0);
    setTotalScore(score);

    // Submit to backend
    try {
      await fetch("/api/health-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "digestive-health",
          answers: answers,
          score: score,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error("Error submitting assessment:", error);
    }

    setShowResults(true);
  };

  const getResultsData = () => {
    const maxScore = questions.length * 4;
    const percentage = Math.round((totalScore / maxScore) * 100);

    if (percentage >= 80) {
      return {
        level: "Excellent",
        color: "text-green-600",
        bgColor: "bg-green-50",
        icon: CheckCircle,
        description:
          "Your digestive health appears to be excellent! You're following great practices for gut wellness.",
        recommendations: [
          "Continue your current healthy digestive habits",
          "Consider advanced gut health testing for optimization",
          "Maintain your high fiber and probiotic intake",
          "Keep up your excellent hydration habits",
        ],
      };
    } else if (percentage >= 60) {
      return {
        level: "Good",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        icon: Heart,
        description:
          "Your digestive health is generally good with some areas for targeted improvement.",
        recommendations: [
          "Increase fiber intake with more fruits and vegetables",
          "Consider adding fermented foods to your diet",
          "Improve meal timing and chewing habits",
          "Focus on stress management for better gut health",
        ],
      };
    } else if (percentage >= 40) {
      return {
        level: "Needs Attention",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        icon: AlertCircle,
        description:
          "Your digestive health shows several areas that need attention and support.",
        recommendations: [
          "Start with simple dietary changes: more fiber, less processed foods",
          "Consider probiotics and digestive enzymes",
          "Improve hydration and meal timing",
          "Address stress factors affecting your gut",
        ],
      };
    } else {
      return {
        level: "High Risk",
        color: "text-red-600",
        bgColor: "bg-red-50",
        icon: Activity,
        description:
          "Your digestive health indicators suggest significant issues that need immediate attention.",
        recommendations: [
          "Consult with a gastroenterologist or lifestyle medicine practitioner",
          "Consider comprehensive digestive health testing",
          "Start gentle dietary modifications immediately",
          "Address underlying stress and lifestyle factors",
        ],
      };
    }
  };

  if (showResults) {
    const results = getResultsData();
    const percentage = Math.round((totalScore / (questions.length * 4)) * 100);

    return (
      <div className="min-h-screen bg-[#FAFBFC]">
        {/* Fixed Navigation */}
        <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <a href="/" className="flex items-center">
                  <img
                    src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
                    alt="Lab2Life"
                    className="h-10 w-auto"
                  />
                </a>
              </div>

              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center text-gray-600 mr-4">
                  <Phone className="h-4 w-4 mr-2" />
                  <span className="font-medium">9687603795</span>
                </div>

                <a
                  href="/get-in-touch"
                  className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full hover:from-green-600 hover:to-teal-600 transition-colors font-medium flex items-center gap-2"
                >
                  Book Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </nav>

        <div className="pt-24 pb-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <a
                href="/resources"
                className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Resources
              </a>

              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Assessment Complete
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
                Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-500 font-medium">
                  Digestive Health
                </span>{" "}
                Results
              </h1>
            </div>

            {/* Score Overview */}
            <div className={`${results.bgColor} rounded-3xl p-8 md:p-12 mb-8`}>
              <div className="flex items-center justify-center mb-8">
                <results.icon className={`h-16 w-16 ${results.color}`} />
              </div>
              <div className="text-center mb-8">
                <h2 className={`text-3xl font-semibold ${results.color} mb-4`}>
                  {results.level} Digestive Health
                </h2>
                <p className="text-xl text-gray-700 mb-6">
                  {results.description}
                </p>

                {/* Score Display */}
                <div className="max-w-md mx-auto">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Your Score</span>
                    <span>
                      {totalScore}/{questions.length * 4} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className={`h-4 rounded-full transition-all duration-1000 ${
                        percentage >= 80
                          ? "bg-green-500"
                          : percentage >= 60
                            ? "bg-blue-500"
                            : percentage >= 40
                              ? "bg-yellow-500"
                              : "bg-red-500"
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
                Personalized Recommendations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="flex items-start bg-green-50 rounded-xl p-4"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
                Recommended Next Steps
              </h3>
              <div className="space-y-6">
                <div className="flex items-start bg-green-50 rounded-xl p-6">
                  <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-full p-3 mr-4 flex-shrink-0">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Gut Check Program
                    </h4>
                    <p className="text-gray-600">
                      Our comprehensive program focuses on restoring digestive
                      health through targeted nutrition and lifestyle
                      interventions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start bg-blue-50 rounded-xl p-6">
                  <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-full p-3 mr-4 flex-shrink-0">
                    <Activity className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Comprehensive Digestive Testing
                    </h4>
                    <p className="text-gray-600">
                      Get detailed insights into your gut microbiome,
                      inflammation markers, and digestive function.
                    </p>
                  </div>
                </div>
                <div className="flex items-start bg-purple-50 rounded-xl p-6">
                  <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-full p-3 mr-4 flex-shrink-0">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Personalized Nutrition Consultation
                    </h4>
                    <p className="text-gray-600">
                      Work with our experts to create a digestive health plan
                      tailored to your specific needs and symptoms.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-3xl p-8 md:p-12 text-center">
              <h3 className="text-3xl font-semibold mb-4">
                Ready to Optimize Your Digestive Health?
              </h3>
              <p className="text-xl mb-8 opacity-90">
                Get personalized guidance from our digestive health experts
                based on your assessment results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/get-in-touch"
                  className="px-8 py-4 bg-white text-green-600 rounded-full hover:bg-gray-100 transition-colors font-medium text-lg"
                >
                  Book Consultation
                </a>
                <a
                  href="/programs"
                  className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-green-600 transition-colors font-medium text-lg"
                >
                  View Programs
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <a href="/" className="flex items-center">
                <img
                  src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
                  alt="Lab2Life"
                  className="h-10 w-auto"
                />
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center text-gray-600 mr-4">
                <Phone className="h-4 w-4 mr-2" />
                <span className="font-medium">9687603795</span>
              </div>

              <a
                href="/get-in-touch"
                className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full hover:from-green-600 hover:to-teal-600 transition-colors font-medium flex items-center gap-2"
              >
                Need Help?
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Assessment Content */}
      <div className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <a
              href="/resources"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Resources
            </a>

            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                <Heart className="h-4 w-4 mr-2" />
                Digestive Health Assessment
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Evaluate Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-500 font-medium">
                Digestive Health
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              This comprehensive assessment evaluates your digestive wellness
              and identifies potential areas for improvement.
            </p>

            {/* Progress Bar */}
            <div className="bg-gray-200 rounded-full h-2 max-w-md mx-auto mb-8">
              <div
                className="bg-gradient-to-r from-green-500 to-teal-500 rounded-full h-2 transition-all duration-500"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <div className="text-sm text-gray-500">
              Question {currentQuestion + 1} of {questions.length} •{" "}
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              Complete
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 mb-8 border border-green-100">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-8 text-center">
              {questions[currentQuestion].question}
            </h2>

            <div className="space-y-4 max-w-2xl mx-auto">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.value)}
                  className={`w-full p-4 rounded-xl text-left transition-all hover:scale-[1.02] border-2 ${
                    answers[currentQuestion] === option.value
                      ? "border-green-500 bg-green-50 text-green-900"
                      : "border-gray-200 hover:border-green-300 hover:bg-green-50/30 bg-white/60 backdrop-blur-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{option.text}</span>
                    {answers[currentQuestion] === option.value && (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors ${
                currentQuestion === 0
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-gray-700 hover:text-gray-900 hover:bg-white/60 backdrop-blur-sm border border-green-200"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="text-sm text-gray-500 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-green-200">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              Complete
            </div>

            <button
              onClick={nextQuestion}
              disabled={answers[currentQuestion] === undefined}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                answers[currentQuestion] !== undefined
                  ? "bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600 hover:scale-105"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {currentQuestion === questions.length - 1
                ? "Get Results"
                : "Next"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-white/60 backdrop-blur-sm py-12 border-t border-green-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>6,500+ Assessments</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>4-5 Minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <span>Expert Developed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
