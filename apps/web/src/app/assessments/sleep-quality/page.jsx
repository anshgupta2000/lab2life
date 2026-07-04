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
  Moon,
} from "lucide-react";

export default function SleepQualityAssessment() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  const questions = [
    {
      id: 1,
      question: "How many hours of sleep do you typically get per night?",
      options: [
        { text: "7-9 hours consistently", value: 4 },
        { text: "6-7 hours most nights", value: 3 },
        { text: "5-6 hours most nights", value: 2 },
        { text: "4-5 hours most nights", value: 1 },
        { text: "Less than 4 hours", value: 0 },
      ],
    },
    {
      id: 2,
      question: "How long does it typically take you to fall asleep?",
      options: [
        { text: "Less than 15 minutes", value: 4 },
        { text: "15-30 minutes", value: 3 },
        { text: "30-60 minutes", value: 2 },
        { text: "1-2 hours", value: 1 },
        { text: "More than 2 hours", value: 0 },
      ],
    },
    {
      id: 3,
      question: "How often do you wake up during the night?",
      options: [
        { text: "Sleep through the night", value: 4 },
        { text: "Wake up once, fall back asleep easily", value: 3 },
        { text: "Wake up 2-3 times per night", value: 2 },
        { text: "Wake up 4-5 times per night", value: 1 },
        { text: "Wake up frequently, very restless", value: 0 },
      ],
    },
    {
      id: 4,
      question: "How refreshed do you feel when you wake up?",
      options: [
        { text: "Very refreshed and energized", value: 4 },
        { text: "Generally refreshed", value: 3 },
        { text: "Somewhat tired but manageable", value: 2 },
        { text: "Tired and groggy", value: 1 },
        { text: "Exhausted and struggle to get up", value: 0 },
      ],
    },
    {
      id: 5,
      question: "How consistent is your sleep schedule?",
      options: [
        { text: "Same bedtime/wake time every day", value: 4 },
        { text: "Mostly consistent, minor variations", value: 3 },
        { text: "Somewhat inconsistent", value: 2 },
        { text: "Very inconsistent schedule", value: 1 },
        { text: "No consistent schedule at all", value: 0 },
      ],
    },
    {
      id: 6,
      question: "How often do you experience insomnia or difficulty sleeping?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely (once a month)", value: 3 },
        { text: "Sometimes (once a week)", value: 2 },
        { text: "Often (several times a week)", value: 1 },
        { text: "Most nights", value: 0 },
      ],
    },
    {
      id: 7,
      question: "How would you rate your sleep environment (darkness, quiet, temperature)?",
      options: [
        { text: "Excellent - dark, quiet, cool", value: 4 },
        { text: "Good - minor disturbances", value: 3 },
        { text: "Fair - some noise/light issues", value: 2 },
        { text: "Poor - multiple disturbances", value: 1 },
        { text: "Very poor - not conducive to sleep", value: 0 },
      ],
    },
    {
      id: 8,
      question: "How often do you use electronic devices (phone, TV, computer) within 1 hour of bedtime?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 1 },
        { text: "Every night", value: 0 },
      ],
    },
    {
      id: 9,
      question: "How often do you consume caffeine after 2 PM?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 10,
      question: "How often do you exercise, and when during the day?",
      options: [
        { text: "Regular exercise, finished 3+ hours before bed", value: 4 },
        { text: "Regular exercise, finished 2-3 hours before bed", value: 3 },
        { text: "Some exercise, sometimes close to bedtime", value: 2 },
        { text: "Little exercise, often close to bedtime", value: 1 },
        { text: "No exercise or intense exercise right before bed", value: 0 },
      ],
    },
    {
      id: 11,
      question: "How often do you experience stress or anxiety at bedtime?",
      options: [
        { text: "Never, feel calm and relaxed", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 1 },
        { text: "Every night, racing thoughts", value: 0 },
      ],
    },
    {
      id: 12,
      question: "How often do you take naps during the day?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely, only when very tired", value: 3 },
        { text: "Sometimes, short naps (20-30 min)", value: 2 },
        { text: "Often, longer naps (1+ hours)", value: 1 },
        { text: "Daily long naps", value: 0 },
      ],
    },
    {
      id: 13,
      question: "How much alcohol do you consume, and when?",
      options: [
        { text: "None or very little", value: 4 },
        { text: "Moderate, not close to bedtime", value: 3 },
        { text: "Moderate, sometimes close to bedtime", value: 2 },
        { text: "Regular consumption, often before bed", value: 1 },
        { text: "Heavy drinking, especially before bed", value: 0 },
      ],
    },
    {
      id: 14,
      question: "How often do you experience nightmares or vivid dreams that disrupt sleep?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 1 },
        { text: "Most nights", value: 0 },
      ],
    },
    {
      id: 15,
      question: "How motivated are you to improve your sleep quality?",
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
          type: "sleep-quality",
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
        description: "Your sleep quality is excellent! You have great sleep habits and consistently restful nights.",
        recommendations: [
          "Continue your current excellent sleep hygiene practices",
          "Share your sleep success strategies with others",
          "Fine-tune your routine for optimal performance",
          "Consider advanced sleep optimization techniques",
        ],
      };
    } else if (percentage >= 60) {
      return {
        level: "Good",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        icon: Moon,
        description: "Your sleep quality is generally good with some areas for improvement.",
        recommendations: [
          "Establish a more consistent sleep schedule",
          "Improve your sleep environment (darkness, quiet, temperature)",
          "Reduce screen time before bed",
          "Create a relaxing bedtime routine",
        ],
      };
    } else if (percentage >= 40) {
      return {
        level: "Needs Attention",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        icon: AlertCircle,
        description: "Your sleep quality shows several areas that need significant improvement.",
        recommendations: [
          "Establish a consistent bedtime and wake time",
          "Address stress and anxiety affecting sleep",
          "Limit caffeine and alcohol consumption",
          "Create a sleep-friendly environment",
        ],
      };
    } else {
      return {
        level: "Poor",
        color: "text-red-600",
        bgColor: "bg-red-50",
        icon: Heart,
        description: "Your sleep quality is poor and likely affecting your overall health and well-being.",
        recommendations: [
          "Consult with a sleep specialist or healthcare provider",
          "Consider a sleep study if issues persist",
          "Implement basic sleep hygiene immediately",
          "Address underlying health or stress issues",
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
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full hover:from-blue-600 hover:to-indigo-600 transition-colors font-medium flex items-center gap-2"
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
                <span className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Assessment Complete
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
                Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 font-medium">
                  Sleep Quality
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
                  {results.level} Sleep Quality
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
                    className="flex items-start bg-blue-50 rounded-xl p-4"
                  >
                    <CheckCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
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
                <div className="flex items-start bg-blue-50 rounded-xl p-6">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full p-3 mr-4 flex-shrink-0">
                    <Moon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Sleep Optimization Program
                    </h4>
                    <p className="text-gray-600">
                      Our comprehensive program helps you develop better sleep habits and addresses underlying factors affecting your rest.
                    </p>
                  </div>
                </div>
                <div className="flex items-start bg-purple-50 rounded-xl p-6">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full p-3 mr-4 flex-shrink-0">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Sleep Health Consultation
                    </h4>
                    <p className="text-gray-600">
                      Work with our sleep specialists to identify and address specific factors impacting your sleep quality.
                    </p>
                  </div>
                </div>
                <div className="flex items-start bg-orange-50 rounded-xl p-6">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full p-3 mr-4 flex-shrink-0">
                    <Activity className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Sleep Optimization Checklist
                    </h4>
                    <p className="text-gray-600">
                      Download our comprehensive guide with proven strategies for improving sleep quality and duration.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-3xl p-8 md:p-12 text-center">
              <h3 className="text-3xl font-semibold mb-4">
                Ready to Transform Your Sleep?
              </h3>
              <p className="text-xl mb-8 opacity-90">
                Get personalized guidance from our sleep health experts based on your assessment results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/get-in-touch"
                  className="px-8 py-4 bg-white text-blue-600 rounded-full hover:bg-gray-100 transition-colors font-medium text-lg"
                >
                  Book Consultation
                </a>
                <a
                  href="/programs"
                  className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-blue-600 transition-colors font-medium text-lg"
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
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
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full hover:from-blue-600 hover:to-indigo-600 transition-colors font-medium flex items-center gap-2"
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
              <span className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                <Moon className="h-4 w-4 mr-2" />
                Sleep Quality Assessment
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Evaluate Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 font-medium">
                Sleep Quality
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              This comprehensive assessment evaluates your sleep patterns and identifies areas for improving your rest and recovery.
            </p>

            {/* Progress Bar */}
            <div className="bg-gray-200 rounded-full h-2 max-w-md mx-auto mb-8">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full h-2 transition-all duration-500"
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
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 mb-8 border border-blue-100">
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
                      ? "border-blue-500 bg-blue-50 text-blue-900"
                      : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/30 bg-white/60 backdrop-blur-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{option.text}</span>
                    {answers[currentQuestion] === option.value && (
                      <CheckCircle className="h-5 w-5 text-blue-600" />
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
                  : "text-gray-700 hover:text-gray-900 hover:bg-white/60 backdrop-blur-sm border border-blue-200"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="text-sm text-gray-500 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-200">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              Complete
            </div>

            <button
              onClick={nextQuestion}
              disabled={answers[currentQuestion] === undefined}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                answers[currentQuestion] !== undefined
                  ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 hover:scale-105"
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
      <div className="bg-white/60 backdrop-blur-sm py-12 border-t border-blue-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>7,200+ Assessments</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>3-4 Minutes</span>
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