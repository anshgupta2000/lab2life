"use client";

import {
  ArrowLeft,
  CheckCircle,
  Flower2,
  Heart,
  Moon,
  Zap,
  Shield,
  Brain,
} from "lucide-react";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import Soma from "../../../components/Soma";
import SocialShare from "../../../components/SocialShare";

export default function SheThrivesPage() {
  const pageTitle = "She Thrives - Women's Health Program | Lab2Life";
  const pageDescription =
    "From hormonal chaos to confident living. Comprehensive women's health optimization program addressing PCOS, menopause, hormonal imbalances, and more.";

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50">
      <Soma />
      <PageHeader />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <a
          href="/programs"
          className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-pink-200/50 text-pink-700 rounded-full text-sm font-medium shadow-sm hover:bg-white/80 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Programs
        </a>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-lg">
            <Flower2 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-500 to-rose-500 font-medium">
              She Thrives
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From hormonal chaos to confident living. Comprehensive women's health 
            optimization program empowering you to take control of your hormonal health 
            and not just survive — but thrive.
          </p>
        </div>

        {/* Key Issues Addressed */}
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-200/50 rounded-3xl p-8 mb-16 shadow-lg">
          <h2 className="text-2xl font-semibold text-pink-800 mb-6 text-center">
            Women's Health Challenges We Address
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-pink-100/50">
              <h3 className="font-semibold text-pink-700 mb-3">
                🌸 PCOS & Irregular Cycles
              </h3>
              <p className="text-gray-700 text-sm">
                Restore hormonal balance, manage insulin resistance, and optimize 
                menstrual health naturally.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-pink-100/50">
              <h3 className="font-semibold text-pink-700 mb-3">
                🔥 Menopause & Hot Flashes
              </h3>
              <p className="text-gray-700 text-sm">
                Navigate menopause with confidence through natural hormone support 
                and lifestyle interventions.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-pink-100/50">
              <h3 className="font-semibold text-pink-700 mb-3">
                🧠 Mood Shifts & Brain Fog
              </h3>
              <p className="text-gray-700 text-sm">
                Address hormonal mood swings, anxiety, and cognitive changes 
                through targeted nutrition and lifestyle strategies.
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-pink-100/50">
              <h3 className="font-semibold text-pink-700 mb-3">
                💪 Bone Health & Vitality
              </h3>
              <p className="text-gray-700 text-sm">
                Strengthen bones, maintain muscle mass, and optimize energy 
                levels throughout every life stage.
              </p>
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: Heart,
              title: "Hormone Balance",
              description: "Restore natural hormonal harmony and cycles",
            },
            {
              icon: Moon,
              title: "Cycle Optimization",
              description: "Regular, pain-free periods and fertility support",
            },
            {
              icon: Shield,
              title: "PCOS Management",
              description: "Natural insulin sensitivity and metabolic health",
            },
            {
              icon: Brain,
              title: "Mood Stability",
              description: "Mental clarity, emotional balance, and confidence",
            },
          ].map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/80 backdrop-blur-sm border border-pink-100/50 rounded-2xl hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center shadow-lg">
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
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-2xl border border-pink-100/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-light text-gray-900 mb-6">
                Our Comprehensive Approach
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Comprehensive hormone testing and analysis
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    PCOS-specific insulin resistance protocols
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Menopause support with natural hormone optimization
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Cycle tracking and fertility awareness education
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Mood and mental health optimization strategies
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Bone health and muscle preservation protocols
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Personalized nutrition for hormonal health
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-pink-500 mr-3 mt-1 flex-shrink-0" />
                  <span>
                    Stress management and sleep optimization
                  </span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-white to-pink-50/50 rounded-2xl p-8 shadow-xl border border-pink-100/50">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  12-24 Week Program
                </h3>
                <div className="text-lg text-gray-600 mb-6">
                  Personalized program duration based on your specific needs
                </div>
                <div className="text-sm text-gray-500 mb-6">
                  <div>✓ Comprehensive hormone testing</div>
                  <div>✓ Personalized protocols</div>
                  <div>✓ Weekly check-ins</div>
                  <div>✓ 6-month follow-up support</div>
                  <div>✓ Access to women's health resources</div>
                  <div>✓ Community support group</div>
                </div>
                <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl p-4 mb-6">
                  <p className="text-pink-800 text-sm font-medium">
                    Program pricing is customized based on your specific health needs, 
                    testing requirements, and program duration.
                  </p>
                </div>
                <a
                  href="/get-in-touch"
                  className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all hover:scale-105 font-medium inline-block shadow-lg"
                >
                  Start Your Journey
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* What Makes Us Different */}
        <div className="mb-16">
          <h2 className="text-3xl font-light text-gray-900 text-center mb-12">
            Why Choose She Thrives?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl shadow-lg border border-pink-100/50">
              <div className="text-2xl mb-4">🔬</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">
                Evidence-Based Approach
              </div>
              <p className="text-gray-700 text-sm">
                Science-backed protocols tailored specifically for women's hormonal health
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg border border-purple-100/50">
              <div className="text-2xl mb-4">👩‍⚕️</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">
                Expert Female Leadership
              </div>
              <p className="text-gray-700 text-sm">
                Led by Dr. Shaifali Gupta who understands women's health challenges firsthand
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl shadow-lg border border-pink-100/50">
              <div className="text-2xl mb-4">🌸</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">
                Holistic Care
              </div>
              <p className="text-gray-700 text-sm">
                Addressing mind, body, and spirit for complete hormonal wellness
              </p>
            </div>
          </div>
        </div>

        {/* Life Stages We Support */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 mb-16 shadow-lg border border-purple-100/50">
          <h2 className="text-2xl font-semibold text-purple-800 mb-6 text-center">
            Supporting Women Through Every Life Stage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="text-3xl mb-3">🌱</div>
              <h3 className="font-semibold text-purple-700 mb-2">Reproductive Years</h3>
              <p className="text-gray-700 text-sm">
                PCOS, irregular cycles, fertility optimization, hormonal acne
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-3">🌿</div>
              <h3 className="font-semibold text-purple-700 mb-2">Perimenopause</h3>
              <p className="text-gray-700 text-sm">
                Cycle changes, mood swings, weight gain, sleep disturbances
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-3">🌺</div>
              <h3 className="font-semibold text-purple-700 mb-2">Menopause & Beyond</h3>
              <p className="text-gray-700 text-sm">
                Hot flashes, bone health, heart health, cognitive function
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-pink-100/50">
          <h2 className="text-2xl font-light text-gray-900 mb-6">
            Ready to Thrive, Not Just Survive?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Take the first step towards hormonal harmony and confident living. 
            Book a consultation to discuss your unique needs and create your personalized program.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-10 py-4 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Book Free Consultation
            </a>
            <a
              href="/programs"
              className="border-2 border-pink-200 bg-white/50 backdrop-blur-sm text-pink-700 px-10 py-4 rounded-full hover:border-pink-300 hover:bg-white/70 transition-all font-medium text-lg"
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