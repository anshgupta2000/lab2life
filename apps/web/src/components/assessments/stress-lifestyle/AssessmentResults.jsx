import {
  ArrowLeft,
  CheckCircle,
  Brain,
  Heart,
  Activity,
  BarChart3,
  TrendingUp,
  Star,
} from "lucide-react";
import AssessmentHeader from "@/components/assessments/stress-lifestyle/AssessmentHeader";
import {
  getResultsData,
  getCategoryScore,
} from "@/data/stressLifestyleAssessmentData";
import { assessmentCategories } from "@/data/stressLifestyleAssessmentData";

export default function AssessmentResults({ totalScore, questions, answers }) {
  const results = getResultsData(totalScore, questions.length);
  const percentage = Math.round((totalScore / (questions.length * 4)) * 100);

  // Calculate category scores
  const categoryScores = assessmentCategories.map((category) => ({
    ...category,
    score: getCategoryScore(category.name, questions, answers || {}),
  }));

  const getScoreColor = (score) => {
    if (score >= 85) return "text-green-600";
    if (score >= 70) return "text-blue-600";
    if (score >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBackground = (score) => {
    if (score >= 85) return "bg-green-100";
    if (score >= 70) return "bg-blue-100";
    if (score >= 50) return "bg-yellow-100";
    return "bg-red-100";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <AssessmentHeader
        ctaText="Book Consultation"
        ctaLink="/get-in-touch"
        isFixed={true}
      />

      <div className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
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
              <span className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                <CheckCircle className="h-4 w-4 mr-2" />
                Assessment Complete
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                Lifestyle Score
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Based on your responses, here's your comprehensive stress and
              lifestyle assessment results with personalized recommendations.
            </p>
          </div>

          {/* Main Score Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8 border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Score Display */}
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                  <div
                    className={`w-20 h-20 rounded-full ${results.bgColor} flex items-center justify-center`}
                  >
                    <span className={`text-3xl font-bold ${results.color}`}>
                      {results.grade}
                    </span>
                  </div>
                  <div>
                    <h2 className={`text-3xl font-bold ${results.color}`}>
                      {results.level}
                    </h2>
                    <p className="text-gray-600">Lifestyle Score</p>
                  </div>
                </div>

                {/* Overall Score */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-600">
                      Overall Score
                    </span>
                    <span
                      className={`text-2xl font-bold ${results.scoreColor}`}
                    >
                      {percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-1000 ${
                        percentage >= 85
                          ? "bg-green-500"
                          : percentage >= 70
                            ? "bg-blue-500"
                            : percentage >= 50
                              ? "bg-yellow-500"
                              : "bg-red-500"
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {totalScore} out of {questions.length * 4} points
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className={`${results.bgColor} rounded-2xl p-6`}>
                <div className="flex items-center gap-3 mb-4">
                  <results.icon className={`h-8 w-8 ${results.color}`} />
                  <h3 className={`text-xl font-semibold ${results.color}`}>
                    Assessment Summary
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {results.description}
                </p>
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
            <div className="flex items-center gap-3 mb-8">
              <BarChart3 className="h-6 w-6 text-purple-600" />
              <h3 className="text-2xl font-semibold text-gray-900">
                Category Breakdown
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryScores.map((category, index) => (
                <div
                  key={index}
                  className={`${getScoreBackground(category.score)} rounded-2xl p-6 border border-gray-100`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{category.icon}</span>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">
                          {category.name}
                        </h4>
                        <p className="text-xs text-gray-500">
                          {category.questions} questions
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-2xl font-bold ${getScoreColor(category.score)}`}
                    >
                      {category.score}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-1000 ${
                        category.score >= 85
                          ? "bg-green-500"
                          : category.score >= 70
                            ? "bg-blue-500"
                            : category.score >= 50
                              ? "bg-yellow-500"
                              : "bg-red-500"
                      }`}
                      style={{ width: `${category.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="h-6 w-6 text-purple-600" />
              <h3 className="text-2xl font-semibold text-gray-900">
                Personalized Recommendations
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="flex items-start bg-purple-50 rounded-xl p-6 border border-purple-100"
                >
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 leading-relaxed">{rec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
            <div className="flex items-center gap-3 mb-8">
              <Star className="h-6 w-6 text-purple-600" />
              <h3 className="text-2xl font-semibold text-gray-900">
                Recommended Programs
              </h3>
            </div>
            <div className="space-y-6">
              <div className="flex items-start bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3 mr-4 flex-shrink-0">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Mind Reset Program
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Our comprehensive program helps you develop effective stress
                    management strategies and create a balanced lifestyle based
                    on your assessment results.
                  </p>
                  <div className="mt-3">
                    <a
                      href="/programs/mind-reset"
                      className="text-purple-600 hover:text-purple-700 font-medium"
                    >
                      Learn More →
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-3 mr-4 flex-shrink-0">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Personalized Consultation
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Get expert guidance from Dr. Shaifali on stress management
                    techniques tailored specifically to your assessment results
                    and lifestyle.
                  </p>
                  <div className="mt-3">
                    <a
                      href="/get-in-touch"
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Book Consultation →
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-full p-3 mr-4 flex-shrink-0">
                  <Activity className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Stress Management Toolkit
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Download our comprehensive toolkit with practical
                    techniques, worksheets, and resources for managing stress in
                    daily life.
                  </p>
                  <div className="mt-3">
                    <a
                      href="/downloads/stress-management-toolkit"
                      className="text-green-600 hover:text-green-700 font-medium"
                    >
                      Download Toolkit →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-3xl p-8 md:p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Transform Your Lifestyle?
            </h3>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Get personalized guidance from our lifestyle medicine experts
              based on your comprehensive assessment results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-in-touch"
                className="px-8 py-4 bg-white text-purple-600 rounded-full hover:bg-gray-100 transition-colors font-semibold text-lg"
              >
                Book Free Consultation
              </a>
              <a
                href="/programs"
                className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-purple-600 transition-colors font-semibold text-lg"
              >
                Explore Programs
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
