"use client";

import {
  ArrowLeft,
  CheckCircle,
  Shield,
  Heart,
  Zap,
  Target,
  Activity,
  Brain,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function InflammationPage() {
  const pageTitle =
    "Inflammation & Immunity - Natural Health Program | Lab2Life";
  const pageDescription =
    "Strengthen your immune system and reduce chronic inflammation through targeted nutrition and lifestyle strategies for optimal health.";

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
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
            Inflammation &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Immunity
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Strengthen your immune system and reduce chronic inflammation
            through targeted nutrition and lifestyle strategies. Build your
            body's natural defense system.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Immune Optimization",
              description:
                "Strengthen your natural immunity through evidence-based protocols",
              icon: Shield,
            },
            {
              title: "Anti-Inflammatory Nutrition",
              description:
                "Targeted meal plans to reduce systemic inflammation naturally",
              icon: Heart,
            },
            {
              title: "Stress Reduction",
              description:
                "Manage cortisol and stress hormones that compromise immunity",
              icon: Brain,
            },
            {
              title: "Recovery Protocols",
              description:
                "Optimize sleep and recovery for immune system restoration",
              icon: Target,
            },
            {
              title: "Micronutrient Support",
              description: "Address deficiencies that weaken immune function",
              icon: Activity,
            },
            {
              title: "Long-term Resilience",
              description:
                "Build sustainable habits for lifelong immune health",
              icon: Zap,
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
                Your Immune Transformation Journey
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Comprehensive immune system assessment and inflammation
                    markers
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Personalized anti-inflammatory nutrition protocols
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Targeted supplement recommendations for immune support
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Stress management and sleep optimization strategies
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Weekly immune function monitoring and adjustments</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Long-term protocols for sustained immune resilience
                  </span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-white to-purple-50/50 rounded-2xl p-8 shadow-xl border border-purple-100/50">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  12-Week Program
                </h3>
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-2">
                  ₹15,000
                </div>
                <p className="text-gray-600 mb-4">
                  Complete immune optimization program
                </p>
                <div className="text-sm text-gray-500 mb-6">
                  <div>✓ Comprehensive assessment</div>
                  <div>✓ Personalized protocols</div>
                  <div>✓ Weekly monitoring</div>
                  <div>✓ 6-month follow-up support</div>
                </div>
                <div className="mb-4">
                  <div className="text-lg font-semibold text-gray-900">
                    Extended Option:
                  </div>
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                    ₹30,000 (24 weeks)
                  </div>
                </div>
                <a
                  href="/get-in-touch"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium inline-block shadow-lg"
                >
                  Boost Your Immunity
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Immune Health Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    A
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Aditi R.</div>
                    <div className="text-sm text-gray-600">
                      Age 31, Bangalore
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Used to catch every cold going around. After 3 months on the
                  program, I haven't been sick once in 8 months. My energy is
                  through the roof!"
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Illness frequency: 80% reduction | Energy levels: Dramatically
                  improved | CRP levels: Normalized
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    S
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Suresh K.</div>
                    <div className="text-sm text-gray-600">Age 45, Chennai</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "My chronic inflammation markers dropped by 60%. My arthritis
                  pain is minimal now, and I feel 10 years younger.
                  Life-changing results!"
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Inflammation markers: 60% reduction | Joint pain:
                  Significantly reduced | Medication decreased
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Strengthen Your Immunity?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Start Your Assessment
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
