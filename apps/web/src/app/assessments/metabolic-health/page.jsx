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
import SocialShare from "../../../components/SocialShare";

export default function MetabolicHealthAssessment() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  const pageTitle =
    "Metabolic Health Assessment - Lab2Life | Free Health Evaluation";
  const pageDescription =
    "Evaluate your metabolic health with our comprehensive 25-question assessment. Get personalized recommendations from Lab2Life's health experts.";

  const questions = [
    {
      id: 1,
      question:
        "How often do you experience energy crashes throughout the day?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely (once a week)", value: 3 },
        { text: "Sometimes (2-3 times a week)", value: 2 },
        { text: "Often (4-5 times a week)", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 2,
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
      id: 3,
      question: "How often do you engage in physical exercise?",
      options: [
        { text: "5+ times per week", value: 4 },
        { text: "3-4 times per week", value: 3 },
        { text: "1-2 times per week", value: 2 },
        { text: "Occasionally (few times a month)", value: 1 },
        { text: "Rarely or never", value: 0 },
      ],
    },
    {
      id: 4,
      question: "How would you describe your stress levels?",
      options: [
        { text: "Very low, I feel calm most of the time", value: 4 },
        { text: "Low, occasional mild stress", value: 3 },
        { text: "Moderate, manageable stress levels", value: 2 },
        { text: "High, frequently feel overwhelmed", value: 1 },
        { text: "Very high, constantly stressed", value: 0 },
      ],
    },
    {
      id: 5,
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
      id: 6,
      question: "How many servings of fruits and vegetables do you eat daily?",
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
      question: "How often do you experience sugar cravings?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely (once a week)", value: 3 },
        { text: "Sometimes (2-3 times a week)", value: 2 },
        { text: "Often (4-5 times a week)", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 8,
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
      id: 9,
      question:
        "Do you have a family history of diabetes, heart disease, or metabolic disorders?",
      options: [
        { text: "No family history", value: 4 },
        { text: "Distant relatives (grandparents, aunts/uncles)", value: 3 },
        { text: "One parent has condition", value: 2 },
        { text: "Both parents have condition", value: 1 },
        { text: "Multiple close relatives affected", value: 0 },
      ],
    },
    {
      id: 10,
      question: "How would you describe your waist-to-hip ratio?",
      options: [
        { text: "Healthy/Normal proportions", value: 4 },
        { text: "Slightly above ideal", value: 3 },
        { text: "Moderately above ideal", value: 2 },
        { text: "Significantly above ideal", value: 1 },
        { text: "Concerning proportions", value: 0 },
      ],
    },
    {
      id: 11,
      question: "How often do you feel hungry between meals?",
      options: [
        { text: "Rarely, satisfied between meals", value: 4 },
        { text: "Occasionally", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 1 },
        { text: "Constantly hungry", value: 0 },
      ],
    },
    {
      id: 12,
      question: "How would you rate your energy levels in the morning?",
      options: [
        { text: "High energy, wake up refreshed", value: 4 },
        { text: "Good energy after coffee/breakfast", value: 3 },
        { text: "Moderate energy, takes time to wake up", value: 2 },
        { text: "Low energy, struggle to get going", value: 1 },
        { text: "Very low energy, feel exhausted", value: 0 },
      ],
    },
    {
      id: 13,
      question: "How often do you eat meals at regular times?",
      options: [
        { text: "Always eat at consistent times", value: 4 },
        { text: "Usually consistent meal times", value: 3 },
        { text: "Sometimes irregular", value: 2 },
        { text: "Often irregular", value: 1 },
        { text: "Very irregular eating pattern", value: 0 },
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
      question: "How often do you experience mood swings related to eating?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 1 },
        { text: "Very often", value: 0 },
      ],
    },
    {
      id: 16,
      question: "How would you describe your portion sizes?",
      options: [
        { text: "Appropriate, I stop when satisfied", value: 4 },
        { text: "Usually appropriate", value: 3 },
        { text: "Sometimes too large", value: 2 },
        { text: "Often too large", value: 1 },
        { text: "Consistently oversized", value: 0 },
      ],
    },
    {
      id: 17,
      question: "How often do you take vitamins or supplements?",
      options: [
        { text: "Daily, well-planned regimen", value: 4 },
        { text: "Most days", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Rarely", value: 1 },
        { text: "Never", value: 0 },
      ],
    },
    {
      id: 18,
      question: "How often do you experience digestive issues?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 19,
      question: "How would you rate your overall inflammation levels?",
      options: [
        { text: "Low, rarely experience inflammation", value: 4 },
        { text: "Mild, occasional joint stiffness", value: 3 },
        { text: "Moderate, some chronic symptoms", value: 2 },
        { text: "High, frequent inflammatory symptoms", value: 1 },
        { text: "Very high, chronic inflammation", value: 0 },
      ],
    },
    {
      id: 20,
      question:
        "How often do you eat late at night (within 2 hours of bedtime)?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely (once a week)", value: 3 },
        { text: "Sometimes (2-3 times a week)", value: 2 },
        { text: "Often (4-5 times a week)", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 21,
      question: "How would you describe your relationship with food?",
      options: [
        { text: "Healthy, eat for nourishment", value: 4 },
        { text: "Mostly healthy with occasional issues", value: 3 },
        { text: "Sometimes use food for comfort", value: 2 },
        { text: "Often emotional eating", value: 1 },
        { text: "Problematic relationship with food", value: 0 },
      ],
    },
    {
      id: 22,
      question:
        "How often do you experience brain fog or difficulty concentrating?",
      options: [
        { text: "Never", value: 4 },
        { text: "Rarely", value: 3 },
        { text: "Sometimes", value: 2 },
        { text: "Often", value: 1 },
        { text: "Daily", value: 0 },
      ],
    },
    {
      id: 23,
      question: "How regularly do you get blood work done?",
      options: [
        { text: "Annually with comprehensive panels", value: 4 },
        { text: "Annually with basic panels", value: 3 },
        { text: "Every 2-3 years", value: 2 },
        { text: "Only when required", value: 1 },
        { text: "Never or very rarely", value: 0 },
      ],
    },
    {
      id: 24,
      question: "How would you rate your metabolism?",
      options: [
        { text: "Fast, maintain weight easily", value: 4 },
        { text: "Normal, weight stable with effort", value: 3 },
        { text: "Slow, weight gain with normal eating", value: 2 },
        { text: "Very slow, constant weight struggles", value: 1 },
        { text: "Extremely slow, severe weight issues", value: 0 },
      ],
    },
    {
      id: 25,
      question:
        "How motivated are you to make lifestyle changes for better health?",
      options: [
        { text: "Very motivated, ready to start now", value: 4 },
        { text: "Motivated, planning to make changes", value: 3 },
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
          type: "metabolic-health",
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
          "Your metabolic health appears to be in excellent condition! You're following many best practices.",
        recommendations: [
          "Continue your current healthy lifestyle habits",
          "Consider advanced biomarker testing for optimization",
          "Focus on maintaining consistency in your routines",
          "Share your success strategies with others",
        ],
      };
    } else if (percentage >= 60) {
      return {
        level: "Good",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        icon: Activity,
        description:
          "Your metabolic health is generally good with room for targeted improvements.",
        recommendations: [
          "Focus on consistency in sleep and meal timing",
          "Increase vegetable intake and reduce processed foods",
          "Add more regular physical activity",
          "Consider stress management techniques",
        ],
      };
    } else if (percentage >= 40) {
      return {
        level: "Needs Attention",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        icon: AlertCircle,
        description:
          "Your metabolic health shows several areas that need attention and improvement.",
        recommendations: [
          "Prioritize sleep hygiene and consistent sleep schedule",
          "Reduce processed foods and increase whole foods",
          "Start with gentle exercise like walking",
          "Consider professional guidance for meal planning",
        ],
      };
    } else {
      return {
        level: "High Risk",
        color: "text-red-600",
        bgColor: "bg-red-50",
        icon: Heart,
        description:
          "Your metabolic health indicators suggest significant risk factors that require immediate attention.",
        recommendations: [
          "Consult with a healthcare provider immediately",
          "Consider comprehensive lab testing",
          "Start with small, manageable lifestyle changes",
          "Seek support from health professionals",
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
                  <span className="font-medium">+91 9687603795</span>
                </div>

                <a
                  href="/get-in-touch"
                  className="px-6 py-2.5 bg-[#28a745] text-white rounded-full hover:bg-green-600 transition-colors font-medium flex items-center gap-2"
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
                href="/"
                className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </a>

              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Assessment Complete
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
                Your{" "}
                <span className="text-[#28a745] font-medium">
                  Metabolic Health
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
                  {results.level} Metabolic Health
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
                    className="flex items-start bg-gray-50 rounded-xl p-4"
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
                <div className="flex items-start bg-blue-50 rounded-xl p-6">
                  <div className="bg-[#28a745] rounded-full p-3 mr-4 flex-shrink-0">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Get Lab Testing
                    </h4>
                    <p className="text-gray-600">
                      Comprehensive blood work can reveal specific biomarkers
                      and provide deeper insights into your metabolic health.
                    </p>
                  </div>
                </div>
                <div className="flex items-start bg-green-50 rounded-xl p-6">
                  <div className="bg-[#28a745] rounded-full p-3 mr-4 flex-shrink-0">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Personalized Consultation
                    </h4>
                    <p className="text-gray-600">
                      Speak with our board-certified lifestyle medicine
                      physicians for tailored recommendations based on your
                      results.
                    </p>
                  </div>
                </div>
                <div className="flex items-start bg-purple-50 rounded-xl p-6">
                  <div className="bg-[#28a745] rounded-full p-3 mr-4 flex-shrink-0">
                    <Activity className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Join a Program
                    </h4>
                    <p className="text-gray-600">
                      Consider our Sugar Code, Weight Rewind, or other targeted
                      programs designed for your specific health goals.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-[#28a745] text-white rounded-3xl p-8 md:p-12 text-center">
              <h3 className="text-3xl font-semibold mb-4">
                Ready to Optimize Your Health?
              </h3>
              <p className="text-xl mb-8 opacity-90">
                Get personalized guidance from our health experts based on your
                assessment results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/get-in-touch"
                  className="px-8 py-4 bg-white text-[#28a745] rounded-full hover:bg-gray-100 transition-colors font-medium text-lg"
                >
                  Book Consultation
                </a>
                <a
                  href="/programs"
                  className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-[#28a745] transition-colors font-medium text-lg"
                >
                  View Programs
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Google Fonts */}
        <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
          
          body {
            font-family: 'Inter', sans-serif;
          }
        `}</style>
      </div>
    );
  }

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
                <span className="font-medium">+91 9687603795</span>
              </div>

              <a
                href="/get-in-touch"
                className="px-6 py-2.5 bg-[#28a745] text-white rounded-full hover:bg-green-600 transition-colors font-medium flex items-center gap-2"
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
              href="/"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </a>

            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                <Activity className="h-4 w-4 mr-2" />
                Metabolic Health Assessment
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Understand Your{" "}
              <span className="text-[#28a745] font-medium">
                Metabolic Health
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              This comprehensive assessment helps us understand your unique
              health profile and create personalized recommendations.
            </p>

            {/* Progress Bar */}
            <div className="bg-gray-200 rounded-full h-2 max-w-md mx-auto mb-8">
              <div
                className="bg-[#28a745] rounded-full h-2 transition-all duration-500"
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
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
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
                      ? "border-[#28a745] bg-green-50 text-green-900"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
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
                  : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="text-sm text-gray-500">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              Complete
            </div>

            <button
              onClick={nextQuestion}
              disabled={answers[currentQuestion] === undefined}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                answers[currentQuestion] !== undefined
                  ? "bg-[#28a745] text-white hover:bg-green-600 hover:scale-105"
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
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>10,000+ Assessments</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>5-7 Minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <span>Expert Developed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Google Fonts */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
        }

        @media (prefers-reduced-motion: reduce) {
          .hover\\:scale-105,
          .hover\\:scale-\\[1\\.02\\] {
            transform: none !important;
          }
        }
      `}</style>

      {/* Social Share - Floating */}
      <div className="fixed bottom-6 right-6 z-40">
        <SocialShare
          title={pageTitle}
          description={pageDescription}
          size="small"
          className="shadow-2xl"
        />
      </div>
    </div>
  );
}
