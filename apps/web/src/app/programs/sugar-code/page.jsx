"use client";

import {
  ArrowLeft,
  CheckCircle,
  Activity,
  TrendingDown,
  Shield,
  Heart,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function SugarCodePage() {
  const pageTitle =
    "The Sugar Code - Natural Blood Sugar Management | Lab2Life";
  const pageDescription =
    "Master your blood sugar naturally without medications. Evidence-based program to reverse insulin resistance and achieve optimal metabolic health.";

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
            <Activity className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
            The{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Sugar Code
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Master your blood sugar naturally without medications. Our
            comprehensive approach combines cutting-edge science with practical
            lifestyle strategies to reverse insulin resistance and achieve
            optimal metabolic health.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-100/50">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-2">
              87%
            </div>
            <p className="text-gray-600">
              of participants reduced HbA1c levels
            </p>
          </div>
          <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-100/50">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-2">
              6 weeks
            </div>
            <p className="text-gray-600">average time to see improvements</p>
          </div>
          <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-100/50">
            <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-2">
              100%
            </div>
            <p className="text-gray-600">natural, medication-free approach</p>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: TrendingDown,
              title: "Lower Blood Sugar",
              description: "Achieve stable glucose levels throughout the day",
            },
            {
              icon: Shield,
              title: "Reverse Insulin Resistance",
              description: "Improve your body's insulin sensitivity naturally",
            },
            {
              icon: Heart,
              title: "Heart Health",
              description: "Reduce cardiovascular risk factors",
            },
            {
              icon: Activity,
              title: "Sustained Energy",
              description: "Eliminate energy crashes and fatigue",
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
                What's Included
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Comprehensive metabolic assessment and lab analysis
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Personalized meal plans with precise macronutrient ratios
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Exercise protocols designed for glucose optimization
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Stress management techniques proven to lower cortisol
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Weekly monitoring sessions with our metabolic specialists
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Natural supplement recommendations when needed</span>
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
                  Complete transformation package
                </p>
                <div className="text-sm text-gray-500 mb-6">
                  <div>✓ Lab analysis & consultation</div>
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
            Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    R
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Raj K.</div>
                    <div className="text-sm text-gray-600">Age 45, Mumbai</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "My HbA1c dropped from 8.2 to 6.1 in just 10 weeks. No
                  medications, just the right approach. I feel 20 years
                  younger!"
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  HbA1c: 8.2 → 6.1 | Weight: -12 kg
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
                    <div className="font-semibold text-gray-900">Sita M.</div>
                    <div className="text-sm text-gray-600">Age 52, Delhi</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Pre-diabetic for 3 years, now my blood sugar is completely
                  normal. The energy levels are incredible!"
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Fasting glucose: 126 → 89 mg/dL
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Crack Your Sugar Code?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Book Your Assessment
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
