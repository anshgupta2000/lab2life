"use client";

import {
  ArrowLeft,
  CheckCircle,
  Heart,
  TrendingDown,
  Shield,
  Zap,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function CholesterolPage() {
  const pageTitle = "The Cholesterol Reality - Heart Health Program | Lab2Life";
  const pageDescription =
    "Discover the truth about cholesterol and optimize your cardiovascular health naturally. Evidence-based approach beyond numbers to create lasting heart health.";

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
            <Heart className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
            The{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Cholesterol Reality
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the truth about cholesterol and optimize your
            cardiovascular health naturally. Our evidence-based approach goes
            beyond numbers to address root causes and create lasting heart
            health.
          </p>
        </div>

        {/* Myth Busting Section */}
        <div className="bg-gradient-to-br from-red-50 to-pink-50 border border-red-200/50 rounded-3xl p-8 mb-16 shadow-lg">
          <h2 className="text-2xl font-semibold text-red-800 mb-6 text-center">
            Common Cholesterol Myths Debunked
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-purple-100/50">
              <h3 className="font-semibold text-red-700 mb-3">
                ❌ MYTH: All cholesterol is bad
              </h3>
              <p className="text-gray-700 text-sm">
                ✅ REALITY: HDL cholesterol is protective and essential for
                hormone production and cell membranes.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-purple-100/50">
              <h3 className="font-semibold text-red-700 mb-3">
                ❌ MYTH: Dietary cholesterol raises blood cholesterol
              </h3>
              <p className="text-gray-700 text-sm">
                ✅ REALITY: Your liver produces 80% of cholesterol. Dietary
                sources have minimal impact.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-purple-100/50">
              <h3 className="font-semibold text-red-700 mb-3">
                ❌ MYTH: Statins are the only solution
              </h3>
              <p className="text-gray-700 text-sm">
                ✅ REALITY: Lifestyle changes can be more effective than
                medications for many people.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-purple-100/50">
              <h3 className="font-semibold text-red-700 mb-3">
                ❌ MYTH: Low cholesterol is always better
              </h3>
              <p className="text-gray-700 text-sm">
                ✅ REALITY: Extremely low cholesterol can impact brain function
                and hormone production.
              </p>
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: Heart,
              title: "Heart Protection",
              description: "Reduce cardiovascular disease risk naturally",
            },
            {
              icon: TrendingDown,
              title: "Optimize Ratios",
              description: "Improve HDL/LDL ratios without medications",
            },
            {
              icon: Shield,
              title: "Inflammation Control",
              description: "Address root causes of arterial inflammation",
            },
            {
              icon: Zap,
              title: "Energy Boost",
              description: "Improve circulation and cellular energy",
            },
          ].map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/80 backdrop-blur-sm border border-purple-100/50 rounded-2xl hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <benefit.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Program Details */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-2xl border border-purple-100/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-light text-gray-900 mb-6">
                Our Comprehensive Approach
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Advanced lipid panel analysis beyond basic cholesterol
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Particle size testing to assess true cardiovascular risk
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Personalized nutrition plan for optimal lipid profiles
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Natural therapies to reduce inflammation and oxidation
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Exercise protocols specifically designed for heart health
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Stress management to reduce cortisol-induced inflammation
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
                <p className="text-gray-600 mb-4">Heart health optimization</p>
                <div className="text-sm text-gray-500 mb-6">
                  <div>✓ Advanced lipid testing</div>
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
                  Protect Your Heart
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* What We Focus On */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            What We Actually Focus On
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg border border-purple-100/50">
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 mb-2">
                HDL/Total Ratio
              </div>
              <p className="text-gray-700 text-sm">
                More important than total cholesterol numbers
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-purple-50 rounded-2xl shadow-lg border border-purple-100/50">
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-purple-500 mb-2">
                Particle Size
              </div>
              <p className="text-gray-700 text-sm">
                Small, dense LDL is the real concern
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg border border-purple-100/50">
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-2">
                Inflammation
              </div>
              <p className="text-gray-700 text-sm">
                CRP and oxidative stress markers
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Optimize Your Heart Health?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Get Your Assessment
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
