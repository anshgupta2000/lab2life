"use client";

import {
  ArrowLeft,
  CheckCircle,
  Shield,
  Heart,
  Zap,
  Target,
  Activity,
  Smile,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function GutCheckPage() {
  const pageTitle = "Gut Check - Digestive Health & Microbiome Balance | Lab2Life";
  const pageDescription = "Restore digestive health and optimize your microbiome balance through personalized nutrition and lifestyle interventions. Your gut is your second brain.";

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
            Gut{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Check
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Restore digestive health and optimize your microbiome balance
            through personalized nutrition and lifestyle interventions. Your gut
            is your second brain - let's make it work for you.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Microbiome Analysis",
              description:
                "Comprehensive gut health assessment and bacterial balance evaluation",
              icon: Shield,
            },
            {
              title: "Digestive Healing",
              description:
                "Repair gut lining and restore proper digestive function naturally",
              icon: Heart,
            },
            {
              title: "Personalized Nutrition",
              description:
                "Custom meal plans based on your unique digestive needs and intolerances",
              icon: Zap,
            },
            {
              title: "Symptom Resolution",
              description:
                "Address bloating, gas, irregularity, and other digestive concerns",
              icon: Target,
            },
            {
              title: "Immune Support",
              description:
                "Strengthen immunity through gut health optimization",
              icon: Activity,
            },
            {
              title: "Long-term Wellness",
              description:
                "Sustainable strategies for lifelong digestive health",
              icon: Smile,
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
                Your Gut Restoration Journey
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Comprehensive digestive health assessment and symptom
                    analysis
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Personalized gut healing protocol with targeted supplements
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Anti-inflammatory meal plans and gut-friendly recipes
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Stress management techniques for gut-brain health</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Weekly progress tracking and plan adjustments</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Long-term maintenance strategies for optimal gut health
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
                  Complete gut restoration program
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
                  Restore Your Gut
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Conditions We Address */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Digestive Issues We Address
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Digestive Symptoms
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Chronic bloating and gas</li>
                <li>• Irregular bowel movements</li>
                <li>• Stomach pain and cramping</li>
                <li>• Acid reflux and heartburn</li>
              </ul>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Chronic Conditions
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• IBS and IBD management</li>
                <li>• Food sensitivities and allergies</li>
                <li>• Leaky gut syndrome</li>
                <li>• SIBO and dysbiosis</li>
              </ul>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Related Health Issues
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Autoimmune conditions</li>
                <li>• Skin problems and eczema</li>
                <li>• Mood and energy issues</li>
                <li>• Frequent infections</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Gut Health Transformations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    K
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Kavya M.</div>
                    <div className="text-sm text-gray-600">Age 29, Pune</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "10 years of IBS symptoms completely resolved in 3 months. I can finally eat without fear and enjoy social meals again. Life-changing program!"
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  IBS symptoms: 90% reduction | Bloating: Eliminated | Energy: Significantly improved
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
                    <div className="font-semibold text-gray-900">Rahul P.</div>
                    <div className="text-sm text-gray-600">Age 34, Hyderabad</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "My autoimmune condition improved dramatically once we healed my gut. My rheumatologist was amazed at my latest blood work results."
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Inflammation markers: 70% reduction | Joint pain: Minimal | Medication reduced
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Check Your Gut Health?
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