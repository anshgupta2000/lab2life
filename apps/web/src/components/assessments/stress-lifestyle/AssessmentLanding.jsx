import { Brain, ArrowRight, Clock, Target, Award } from "lucide-react";
import AssessmentHeader from "@/components/assessments/stress-lifestyle/AssessmentHeader";
import TrustIndicators from "@/components/assessments/stress-lifestyle/TrustIndicators";
import { assessmentCategories } from "@/data/stressLifestyleAssessmentData";

export default function AssessmentLanding({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <AssessmentHeader isFixed={false} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-6">
            <span className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              <Brain className="h-4 w-4 mr-2" />
              Comprehensive Lifestyle Assessment
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Discover Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
              Stress & Lifestyle
            </span>{" "}
            Score
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Take our evidence-based assessment to understand how stress and
            lifestyle factors impact your health. Get personalized insights
            and actionable recommendations from our lifestyle medicine
            experts.
          </p>

          {/* Assessment Preview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
            {assessmentCategories.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {category.questions} questions
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={onStart}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all font-semibold text-lg flex items-center gap-3 mx-auto hover:scale-105"
          >
            Start Your Assessment
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Quick & Comprehensive
            </h3>
            <p className="text-gray-600">
              30 evidence-based questions covering all aspects of stress and
              lifestyle. Takes only 8-10 minutes to complete.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Personalized Insights
            </h3>
            <p className="text-gray-600">
              Get detailed analysis of your stress patterns with category-wise
              breakdown breakdown and personalized recommendations.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Award className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Expert-Developed
            </h3>
            <p className="text-gray-600">
              Created by lifestyle medicine physicians using proven
              methodologies for accurate stress and wellness assessment.
            </p>
          </div>
        </div>

        {/* Trust Indicators */}
        <TrustIndicators variant="landing" />
      </div>
    </div>
  );
}
