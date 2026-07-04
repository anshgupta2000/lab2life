"use client";

import {
  ArrowLeft,
  CheckCircle,
  Stethoscope,
  Heart,
  Brain,
  Zap,
  Shield,
  Target,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function PainDecoderPage() {
  const pageTitle = "Pain Decoder - Oro-Facial Pain Management | Lab2Life";
  const pageDescription =
    "Decode the root of your oro-facial pain and realign your life with science, stillness and self-care. Comprehensive pain management program.";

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
            <Stethoscope className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
            Pain{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
              Decoder
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Decode the root of your oro-facial pain and realign your life with
            science, stillness and self-care. A comprehensive approach to
            understanding and managing chronic pain.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Pain Analysis",
              description:
                "Scientific assessment to identify the root causes of your pain",
              icon: Stethoscope,
            },
            {
              title: "Holistic Treatment",
              description:
                "Integrative approach combining medical and lifestyle interventions",
              icon: Heart,
            },
            {
              title: "Mindfulness Practices",
              description:
                "Techniques to manage pain perception and enhance quality of life",
              icon: Brain,
            },
            {
              title: "Nutritional Support",
              description:
                "Anti-inflammatory nutrition to support healing and recovery",
              icon: Zap,
            },
            {
              title: "Stress Management",
              description:
                "Address stress and emotional factors that contribute to pain",
              icon: Shield,
            },
            {
              title: "Targeted Therapy",
              description:
                "Personalized treatment protocols for your specific condition",
              icon: Target,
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
                Your Pain Management Journey
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Comprehensive pain assessment and diagnostic evaluation
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Personalized treatment plan addressing root causes
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Mindfulness and pain management coaching sessions</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Anti-inflammatory nutrition and supplement protocols
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Stress reduction techniques and emotional support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Long-term pain management strategies and lifestyle changes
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
                  Complete pain management program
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
                  Decode Your Pain
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Conditions Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Conditions We Address
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Oro-Facial Pain
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• TMJ disorders and jaw pain</li>
                <li>• Facial neuralgia and nerve pain</li>
                <li>• Headaches and migraines</li>
                <li>• Dental and gum pain</li>
              </ul>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Related Symptoms
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Chronic tension and stress</li>
                <li>• Sleep disturbances from pain</li>
                <li>• Muscle stiffness and spasms</li>
                <li>• Limited jaw mobility</li>
              </ul>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Impact on Life
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Difficulty eating and speaking</li>
                <li>• Reduced quality of life</li>
                <li>• Emotional and mental stress</li>
                <li>• Social and work limitations</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Pain Relief Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-purple-100/50">
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-12 h-12 flex items-center justify-center text-white font-semibold shadow-lg">
                    A
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Anita K.</div>
                    <div className="text-sm text-gray-600">
                      Age 41, Bangalore
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "15 years of TMJ pain made eating a nightmare. After this
                  program, I can finally enjoy meals with my family again. The
                  holistic approach was life-changing."
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  TMJ pain: 80% reduction | Jaw mobility: Fully restored |
                  Quality of life: Dramatically improved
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
                    <div className="font-semibold text-gray-900">Vikram S.</div>
                    <div className="text-sm text-gray-600">Age 35, Pune</div>
                  </div>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Chronic facial pain was affecting my work and relationships.
                  The program helped me understand the connection between stress
                  and pain. I'm pain-free now!"
                </p>
                <div className="text-sm text-purple-600 font-semibold">
                  Facial pain: Eliminated | Stress levels: Significantly reduced
                  | Work performance: Improved
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Decode Your Pain?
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
