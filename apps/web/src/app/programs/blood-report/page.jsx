"use client";

import {
  ArrowLeft,
  CheckCircle,
  TestTube,
  TrendingUp,
  FileText,
  Target,
  Users,
  Clock,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function BloodReportPage() {
  const pageTitle =
    "Decode Your Blood Report - Comprehensive Analysis | Lab2Life";
  const pageDescription =
    "Transform confusing numbers into actionable insights. Comprehensive blood report analysis beyond normal ranges to uncover your body's story.";

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Soma />
      <PageHeader />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <a
          href="/programs"
          className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 text-purple-700 rounded-full text-sm font-medium shadow-sm hover:bg-white/80 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Programs
        </a>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-lg">
            <TestTube className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
            Decode Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Blood Report
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Transform confusing numbers into actionable insights. Our
            comprehensive blood report analysis goes beyond normal ranges to
            uncover the story your body is telling.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Detailed Analysis",
              description:
                "Every parameter explained in simple terms with actionable insights",
              icon: FileText,
            },
            {
              title: "Lifestyle Recommendations",
              description:
                "Personalized diet and lifestyle changes based on your results",
              icon: Target,
            },
            {
              title: "Trend Tracking",
              description:
                "Monitor improvements over time with regular follow-ups",
              icon: TrendingUp,
            },
            {
              title: "Root Cause Focus",
              description:
                "Identify underlying issues before they become problems",
              icon: TestTube,
            },
            {
              title: "Natural Solutions",
              description:
                "Drug-free approaches to optimize your health markers",
              icon: CheckCircle,
            },
            {
              title: "Expert Guidance",
              description: "Direct consultation with our pathologist-doctors",
              icon: Users,
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/80 backdrop-blur-sm border border-purple-100/50 rounded-2xl hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Program Details */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-2xl border border-purple-100/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-light text-gray-900 mb-6">
                What You Get
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Comprehensive 25+ parameter blood analysis</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Detailed report with easy-to-understand explanations
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Personalized lifestyle and dietary recommendations
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>30-minute consultation with our expert team</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Follow-up support for 3 months</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-white to-purple-50/50 rounded-2xl p-8 shadow-xl border border-purple-100/50">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Program Investment
                </h3>
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-2">
                  ₹1,500
                </div>
                <p className="text-gray-600 mb-6">
                  One-time comprehensive analysis
                </p>
                <a
                  href="/get-in-touch"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium inline-block shadow-lg"
                >
                  Get Started Today
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    S
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Sharma R.</div>
                    <div className="text-sm text-gray-600">Age 42, Delhi</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Finally understood what my blood work meant! The analysis
                  revealed nutritional deficiencies I had for years. Simple
                  changes made a huge difference."
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Vitamin D: 12 → 38 ng/mL | Energy levels: Significantly
                  improved
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    M
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Maya K.</div>
                    <div className="text-sm text-gray-600">Age 35, Mumbai</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "My doctor said everything was 'normal' but I felt tired all
                  the time. Lab2Life's analysis found optimal ranges I should
                  target. Game changer!"
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Iron levels optimized | Sleep quality improved | Fatigue
                  eliminated
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50 mb-16">
          {/* Cross-link to Reset & Rise */}
          <div className="mb-12 p-6 bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl border border-teal-200/50">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Want deeper transformation?
            </h3>
            <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
              If you're looking for comprehensive healing beyond blood work
              analysis, consider our flagship program that addresses body,
              breath, biology, and belief.
            </p>
            <a
              href="/programs/reset-and-rise"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-full hover:from-teal-600 hover:to-purple-600 transition-all font-medium gap-2 shadow-lg"
            >
              <span>Explore Reset & Rise (Flagship)</span>
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </a>
          </div>

          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Understand Your Health?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Book Your Analysis
            </a>
            <a
              href="/programs"
              className="border-2 border-purple-200 bg-white/50 backdrop-blur-sm text-purple-700 px-10 py-4 rounded-full hover:border-purple-300 hover:bg-white/70 transition-all font-medium text-lg"
            >
              View All Programs
            </a>
          </div>
        </div>
      </div>

      {/* Social Share - Floating */}
      <div className="fixed bottom-6 right-6 z-40">
        <SocialShare
          title={pageTitle}
          description={pageDescription}
          size="small"
          className="shadow-2xl"
        />
      </div>

      <PageFooter />
    </div>
  );
}
