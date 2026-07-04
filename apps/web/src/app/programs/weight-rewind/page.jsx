"use client";

import {
  ArrowLeft,
  CheckCircle,
  Zap,
  Scale,
  Target,
  Clock,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function WeightRewindPage() {
  const pageTitle = "Weight Rewind - Sustainable Weight Management | Lab2Life";
  const pageDescription = "Reclaim your health, one lifestyle habit at a time. Comprehensive approach beyond diets to create lasting transformation through sustainable lifestyle changes.";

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
            <Zap className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
            Weight{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Rewind
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Reclaim your health, one lifestyle habit at a time. Our
            comprehensive approach goes beyond diets to create lasting
            transformation through sustainable lifestyle changes.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Metabolic Reset",
              description:
                "Understand and optimize your metabolism for sustainable weight management",
              icon: Zap,
            },
            {
              title: "Habit Stacking",
              description:
                "Build healthy habits that stick through proven behavioral science",
              icon: Target,
            },
            {
              title: "Body Composition Analysis",
              description:
                "Focus on muscle gain and fat loss, not just the scale",
              icon: Scale,
            },
            {
              title: "Timing Protocols",
              description:
                "Optimize meal timing and sleep for better metabolic health",
              icon: Clock,
            },
            {
              title: "Stress Management",
              description:
                "Address emotional eating and cortisol's impact on weight",
              icon: CheckCircle,
            },
            {
              title: "Long-term Success",
              description:
                "Create a lifestyle that maintains your ideal weight naturally",
              icon: Target,
            },
          ].map((feature, index) => (
            <div key={index} className="text-center p-6 bg-white/80 backdrop-blur-sm border border-purple-100/50 rounded-2xl hover:shadow-xl transition-all hover:scale-105">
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
                Your Transformation Journey
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Comprehensive metabolic assessment and body composition
                    analysis
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Personalized nutrition plan based on your lifestyle and
                    preferences
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Movement protocols designed for your fitness level and
                    schedule
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Behavioral coaching to address emotional eating patterns
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Weekly check-ins and progress tracking for 12 weeks
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Lifetime access to resources and maintenance protocols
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
                  Complete weight management program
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
                  Start Your Journey
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Transformation Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    P
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Priya S.</div>
                    <div className="text-sm text-gray-600">Age 38, Mumbai</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Lost 18 kg in 5 months and kept it off for over a year. This isn't about dieting - it's about changing your relationship with food and your body."
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Weight: -18 kg | Body Fat: -12% | Energy: ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    V
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Vikram T.</div>
                    <div className="text-sm text-gray-600">Age 42, Bangalore</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Finally understood why previous diets failed. The behavioral coaching was a game-changer. I've maintained my ideal weight effortlessly for 2 years now."
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Weight: -15 kg | Muscle gain: +3 kg | Maintenance: 2+ years
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Rewind Your Health?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Book Your Consultation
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