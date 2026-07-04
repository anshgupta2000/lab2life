import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Brain,
  Clock,
  Target,
  TrendingUp,
} from "lucide-react";
import AssessmentHeader from "@/components/assessments/stress-lifestyle/AssessmentHeader";
import TrustIndicators from "@/components/assessments/stress-lifestyle/TrustIndicators";

export default function AssessmentQuestionnaire({
  currentQuestion,
  questions,
  answers,
  handleAnswer,
  prevQuestion,
  nextQuestion,
}) {
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQuestionData = questions[currentQuestion];
  const answeredQuestions = Object.keys(answers).length;

  // Calculate time remaining (estimated)
  const avgTimePerQuestion = 45; // seconds
  const estimatedTimeRemaining =
    (questions.length - currentQuestion - 1) * avgTimePerQuestion;
  const timeRemainingMinutes = Math.ceil(estimatedTimeRemaining / 60);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <AssessmentHeader
        ctaText="Need Help?"
        ctaLink="/get-in-touch"
        isFixed={true}
      />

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
              <span className="inline-flex items-center px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
                <Brain className="h-4 w-4 mr-2" />
                {currentQuestionData.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Evaluate Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 font-medium">
                Stress & Lifestyle
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              This comprehensive assessment evaluates how stress and lifestyle
              factors impact your overall health and well-being.
            </p>

            {/* Enhanced Progress Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-purple-100/50 shadow-lg max-w-2xl mx-auto">
              {/* Multi-segment Progress Bar */}
              <div className="relative mb-4">
                <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 h-4 rounded-full transition-all duration-700 ease-out relative"
                    style={{
                      width: `${progress}%`,
                    }}
                  >
                    {/* Animated pulse effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                  </div>
                </div>

                {/* Progress markers */}
                <div className="absolute top-0 w-full h-4">
                  {Array.from({ length: Math.ceil(questions.length / 5) }).map(
                    (_, index) => (
                      <div
                        key={index}
                        className="absolute top-0 w-0.5 h-full bg-white/60"
                        style={{
                          left: `${((index * 5) / questions.length) * 100}%`,
                        }}
                      ></div>
                    ),
                  )}
                </div>
              </div>

              {/* Progress Stats Grid */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Target className="h-4 w-4 text-purple-600" />
                    <span className="text-lg font-bold text-gray-900">
                      {currentQuestion + 1}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">Current</span>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-lg font-bold text-gray-900">
                      {answeredQuestions}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">Answered</span>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <TrendingUp className="h-4 w-4 text-blue-600" />
                    <span className="text-lg font-bold text-gray-900">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">Complete</span>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="h-4 w-4 text-orange-600" />
                    <span className="text-lg font-bold text-gray-900">
                      {timeRemainingMinutes}m
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">Remaining</span>
                </div>
              </div>

              {/* Progress Text */}
              <div className="text-center">
                <span className="text-sm text-gray-600">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <div className="text-xs text-gray-500 mt-1">
                  You're{" "}
                  {progress >= 25
                    ? progress >= 50
                      ? progress >= 75
                        ? "almost done!"
                        : "halfway there!"
                      : "making great progress!"
                    : "just getting started!"}
                </div>
              </div>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 mb-8 border border-purple-100 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100/50 to-pink-100/50 rounded-full blur-3xl"></div>

            {/* Category Badge */}
            <div className="text-center mb-6 relative z-10">
              <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 rounded-full text-sm font-medium border border-purple-100/50">
                <Brain className="h-4 w-4 mr-2" />
                {currentQuestionData.category}
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-8 text-center relative z-10">
              {currentQuestionData.question}
            </h2>

            <div className="space-y-3 max-w-2xl mx-auto relative z-10">
              {currentQuestionData.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.value)}
                  className={`w-full p-4 rounded-2xl text-left transition-all duration-300 hover:scale-[1.02] border-2 group relative overflow-hidden ${
                    answers[currentQuestion] === option.value
                      ? "border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 text-purple-900 shadow-lg transform scale-[1.02]"
                      : "border-gray-200 hover:border-purple-300 hover:bg-purple-50/30 bg-white/80 backdrop-blur-sm hover:shadow-md"
                  }`}
                >
                  {/* Selection Animation */}
                  {answers[currentQuestion] === option.value && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 animate-pulse"></div>
                  )}

                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                        {option.emoji}
                      </span>
                      <span className="font-medium text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
                        {option.text}
                      </span>
                    </div>
                    {answers[currentQuestion] === option.value && (
                      <CheckCircle className="h-6 w-6 text-purple-600 animate-bounce" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Enhanced Navigation */}
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                currentQuestion === 0
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-gray-700 hover:text-gray-900 hover:bg-white/80 backdrop-blur-sm border border-purple-200 hover:border-purple-300 hover:scale-105 hover:shadow-md"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            {/* Center Progress Indicator */}
            <div className="text-center">
              <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-200 shadow-sm">
                <span className="text-sm font-semibold text-purple-700">
                  {Math.round(progress)}% Complete
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {questions.length - currentQuestion - 1} questions left
              </div>
            </div>

            <button
              onClick={nextQuestion}
              disabled={answers[currentQuestion] === undefined}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                answers[currentQuestion] !== undefined
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 hover:scale-105 shadow-lg hover:shadow-xl"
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

      <TrustIndicators variant="questionnaire" />
    </div>
  );
}
