"use client";

import {
  ArrowLeft,
  CheckCircle,
  Brain,
  Heart,
  Moon,
  Zap,
  Shield,
  Sun,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function MindResetPage() {
  const pageTitle = "Mind Reset - Mental Wellness & Stress Management | Lab2Life";
  const pageDescription = "Transform your mental wellness through a holistic approach combining stress management, mindfulness practices, and lifestyle medicine for optimal mental health.";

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
            <Brain className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
            Mind{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Reset
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Transform your mental wellness through a holistic approach combining
            stress management, mindfulness practices, and lifestyle medicine.
            Reclaim your peace and mental clarity naturally.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Stress Reset",
              description:
                "Learn evidence-based techniques to manage and reduce chronic stress",
              icon: Brain,
            },
            {
              title: "Mindfulness Training",
              description:
                "Develop daily practices for presence, clarity, and emotional balance",
              icon: Heart,
            },
            {
              title: "Sleep Optimization",
              description:
                "Improve sleep quality for better mental health and recovery",
              icon: Moon,
            },
            {
              title: "Nutritional Psychiatry",
              description:
                "Discover how nutrition directly impacts mood and mental clarity",
              icon: Zap,
            },
            {
              title: "Resilience Building",
              description:
                "Strengthen your ability to bounce back from life's challenges",
              icon: Shield,
            },
            {
              title: "Energy Management",
              description:
                "Balance your mental energy throughout the day for sustained wellness",
              icon: Sun,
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
                Your Wellness Journey
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Comprehensive mental wellness assessment and personalized
                    plan
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Weekly mindfulness and stress management coaching sessions
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Nutritional guidance for optimal brain health and mood
                    support
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Sleep hygiene protocols and relaxation techniques</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Daily practices toolkit for sustained mental wellness
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Access to mental health resources and ongoing support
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
                  Complete mental wellness program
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
                  Reset Your Mind
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Conditions Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            We Support You With
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Mental Wellness
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Chronic stress and overwhelm</li>
                <li>• Anxiety and worry patterns</li>
                <li>• Mood fluctuations and irritability</li>
                <li>• Mental fatigue and burnout</li>
              </ul>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Lifestyle Factors
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Sleep disturbances and insomnia</li>
                <li>• Work-life balance challenges</li>
                <li>• Relationship and social stress</li>
                <li>• Low energy and motivation</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Mental Wellness Transformations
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
                    <div className="text-sm text-gray-600">Age 32, Mumbai</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "After years of anxiety and sleepless nights, I finally found peace. The program taught me practical tools I use every day. My family notices the difference too!"
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Anxiety levels: 70% reduction | Sleep quality: Dramatically improved | Stress management: Excellent
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    R
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Ravi M.</div>
                    <div className="text-sm text-gray-600">Age 38, Delhi</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Work burnout was destroying my life. This program didn't just help with stress - it gave me a new perspective on life. I'm more present with my children now."
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Burnout symptoms: Eliminated | Work productivity: Increased | Family time: More meaningful
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Reset Your Mind?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Start Your Journey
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