"use client";

import {
  ArrowLeft,
  Download,
  FileText,
  CheckCircle,
  Clock,
  Users,
  Award,
  Heart,
  Target,
  Shield,
  Activity,
  Brain,
  TestTube,
  ArrowRight,
} from "lucide-react";
import Soma from "../../../components/Soma";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import SocialShare from "../../../components/SocialShare";

export default function ComprehensiveProgramGuidePage() {
  const pageTitle =
    "Comprehensive Program Guide - Lab2Life | Complete Health Transformation Guide";
  const pageDescription =
    "Download our comprehensive 40-page guide covering all 8 Lab2Life programs, success stories, program comparisons, and getting started information.";

  const guideFeatures = [
    {
      title: "Complete Program Overview",
      description: "Detailed breakdown of all 8 signature programs",
      icon: FileText,
      iconColor: "text-blue-600",
    },
    {
      title: "Success Stories & Case Studies",
      description: "Real transformation stories from our clients",
      icon: Users,
      iconColor: "text-green-600",
    },
    {
      title: "Program Comparison Chart",
      description: "Side-by-side comparison to find your perfect fit",
      icon: Target,
      iconColor: "text-purple-600",
    },
    {
      title: "Getting Started Guide",
      description: "Step-by-step process from consultation to transformation",
      icon: CheckCircle,
      iconColor: "text-emerald-600",
    },
    {
      title: "Science Behind Our Approach",
      description: "Evidence-based research supporting our methods",
      icon: TestTube,
      iconColor: "text-orange-600",
    },
    {
      title: "Lifestyle Medicine Principles",
      description: "Foundational concepts for lasting health changes",
      icon: Heart,
      iconColor: "text-rose-600",
    },
  ];

  const programHighlights = [
    {
      name: "Decode Your Blood Report",
      duration: "4 weeks",
      focus: "Lab Analysis & Personalized Insights",
      color: "from-blue-100 to-purple-100",
    },
    {
      name: "The Sugar Code",
      duration: "6 weeks",
      focus: "Natural Blood Sugar Management",
      color: "from-green-100 to-teal-100",
    },
    {
      name: "The Cholesterol Reality",
      duration: "8 weeks",
      focus: "Heart Health Optimization",
      color: "from-rose-100 to-red-100",
    },
    {
      name: "Weight Rewind",
      duration: "12 weeks",
      focus: "Sustainable Weight Management",
      color: "from-amber-100 to-orange-100",
    },
    {
      name: "Gut Check",
      duration: "6 weeks",
      focus: "Digestive Health & Microbiome",
      color: "from-emerald-100 to-lime-100",
    },
    {
      name: "Inflammation & Immunity",
      duration: "8 weeks",
      focus: "Natural Immunity Support",
      color: "from-purple-100 to-indigo-100",
    },
    {
      name: "Mind Reset",
      duration: "10 weeks",
      focus: "Mental Wellness & Stress Management",
      color: "from-cyan-100 to-blue-100",
    },
    {
      name: "Pain Decoder",
      duration: "8 weeks",
      focus: "Oro-Facial Pain Management",
      color: "from-pink-100 to-rose-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Soma />
      <PageHeader />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <a
            href="/programs"
            className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 text-purple-700 rounded-full text-sm font-medium shadow-sm hover:bg-white/80 transition-all mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Programs
          </a>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-100/50">
            <div className="mb-8">
              <div className="p-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
                <FileText className="h-12 w-12 text-white" />
              </div>

              <h1 className="text-3xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
                Comprehensive
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
                  Program Guide
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                Get the complete guide to all our health transformation
                programs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">
                  40+
                </div>
                <div className="text-gray-600 text-sm">Pages of Content</div>
              </div>
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">8</div>
                <div className="text-gray-600 text-sm">Program Overviews</div>
              </div>
              <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  FREE
                </div>
                <div className="text-gray-600 text-sm">Download</div>
              </div>
            </div>

            <a
              href="/api/download/comprehensive-program-guide"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              <Download className="h-5 w-5 mr-3" />
              Download Free Guide (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section className="py-20 bg-gradient-to-r from-blue-50/30 via-purple-50/30 to-pink-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              What's Inside the Guide
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to understand our programs and choose the
              right path for your health transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guideFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500"
              >
                <div
                  className={`p-4 rounded-2xl bg-white/60 backdrop-blur-sm ${feature.iconColor} w-fit mb-6 shadow-sm`}
                >
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20 bg-gradient-to-br from-orange-50/50 via-pink-50/50 to-purple-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              All 8 Programs at a Glance
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Quick overview of each program covered in detail in the guide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programHighlights.map((program, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${program.color} backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {program.name}
                  </h3>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Duration</div>
                    <div className="text-sm font-medium text-gray-900 flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {program.duration}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{program.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guide Preview */}
      <section className="py-20 bg-gradient-to-r from-purple-50/50 to-pink-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-light text-gray-900 mb-6">
                Guide Preview
              </h2>
              <p className="text-xl text-gray-600">
                Here's what you'll find in each section
              </p>
            </div>

            <div className="space-y-8">
              <div className="border-l-4 border-purple-500 pl-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  Section 1: Introduction to Lifestyle Medicine
                </h3>
                <p className="text-gray-600 mb-4">
                  Understanding the science behind lifestyle interventions, the
                  Lab2Life philosophy, and how our approach differs from
                  conventional medicine.
                </p>
                <div className="text-sm text-purple-600 font-medium">
                  Pages 1-8
                </div>
              </div>

              <div className="border-l-4 border-green-500 pl-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  Section 2: Program Deep Dives
                </h3>
                <p className="text-gray-600 mb-4">
                  Detailed overview of each program, including objectives,
                  methodology, typical outcomes, and ideal candidates for each
                  program.
                </p>
                <div className="text-sm text-green-600 font-medium">
                  Pages 9-28
                </div>
              </div>

              <div className="border-l-4 border-blue-500 pl-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  Section 3: Success Stories & Case Studies
                </h3>
                <p className="text-gray-600 mb-4">
                  Real transformation stories from our clients, including
                  before/after lab results, lifestyle changes, and long-term
                  outcomes.
                </p>
                <div className="text-sm text-blue-600 font-medium">
                  Pages 29-35
                </div>
              </div>

              <div className="border-l-4 border-orange-500 pl-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  Section 4: Getting Started
                </h3>
                <p className="text-gray-600 mb-4">
                  Step-by-step guide to choosing the right program, preparing
                  for your consultation, and what to expect during your
                  transformation journey.
                </p>
                <div className="text-sm text-orange-600 font-medium">
                  Pages 36-40
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <a
                href="/api/download/comprehensive-program-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
              >
                <Download className="h-5 w-5 mr-3" />
                Download Complete Guide
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Real Patient Testimonials */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-purple-900 to-pink-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-white mb-6">
              Real Results from Real Patients
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              See how our patients transformed their health through
              evidence-based lifestyle medicine
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <div className="text-4xl text-amber-400 mb-4">"</div>
              <p className="text-gray-200 mb-6 leading-relaxed">
                "Best plan I have ever followed. Great great help from you,
                Shaifali. Feel truly blessed. Lost 6 kgs in 4 weeks, HbA1c gone
                down to 6.8 gms% in 6 weeks. Urticarial rashes disappeared.
                Thank you so much dear."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full flex items-center justify-center text-white font-semibold">
                  R
                </div>
                <div>
                  <div className="text-white font-semibold">Reena Parekh</div>
                  <div className="text-amber-400 text-sm">Ahmedabad</div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <div className="text-4xl text-blue-400 mb-4">"</div>
              <p className="text-gray-200 mb-6 leading-relaxed">
                "My HbA1c dropped from 8.2 to 6.8 in just 2 months without any
                change of medication. The lab-to-lifestyle approach really
                works!"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-semibold">
                  V
                </div>
                <div>
                  <div className="text-white font-semibold">Vishal Shah</div>
                  <div className="text-blue-400 text-sm">Ahmedabad</div>
                  <div className="text-blue-400 text-sm">
                    Managed Type 2 Diabetes
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <div className="text-4xl text-pink-400 mb-4">"</div>
              <p className="text-gray-200 mb-6 leading-relaxed">
                "I was on so many anti-hypertensives medications and statins
                with high anxiety levels and cholesterol levels. My medications
                have gone down tremendously ( including anti hypertensives and
                statins) down after physician confirmation. Finally found an
                approach that focuses on root causes, not just symptoms. Thank
                you so much !!!"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-semibold">
                  R
                </div>
                <div>
                  <div className="text-white font-semibold">Rajoo Goel</div>
                  <div className="text-pink-400 text-sm">Noida</div>
                  <div className="text-pink-400 text-sm">
                    Heart Health Transformation
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <div className="text-4xl text-green-400 mb-4">"</div>
              <p className="text-gray-200 mb-6 leading-relaxed">
                "Dr Shaifali helped me journey from high blood sugar to normal
                by helping me make sense of what my physiology was saying to me,
                and thereby improving my lifestyle choices. Using her advice, I
                was able to reduce my blood sugar and eventually when he advised
                to stop taking metformin. My doctor said 'I knew that it's
                theoretically possible, but I have never seen it happen. And you
                managed it within such a short time.' My blood sugar is stable
                now for almost a year. The key is knowledge, exercise and
                appropriate diet changes."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-teal-400 rounded-full flex items-center justify-center text-white font-semibold">
                  S
                </div>
                <div>
                  <div className="text-white font-semibold">
                    Sukhad Keshkamat, PhD
                  </div>
                  <div className="text-green-400 text-sm">Netherlands</div>
                  <div className="text-green-400 text-sm">Diabetes Control</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-50/50 to-pink-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100/50">
            <div className="mb-8">
              <Heart className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h2 className="text-3xl font-light text-gray-900 mb-6">
                Ready to Start Your Transformation?
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Download the guide now and book a free consultation to discuss
                which program is right for you.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="/api/download/comprehensive-program-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium text-lg shadow-xl flex items-center justify-center gap-2"
              >
                <Download className="h-5 w-5" />
                Download Guide
              </a>
              <a
                href="/get-in-touch"
                className="px-10 py-4 border-2 border-purple-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-purple-300 hover:bg-white/90 transition-all font-medium text-lg shadow-lg flex items-center justify-center gap-2"
              >
                Book Consultation
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />

      {/* Social Share - Floating */}
      <div className="fixed bottom-6 right-6 z-40">
        <SocialShare
          title={pageTitle}
          description={pageDescription}
          size="small"
          className="shadow-2xl"
        />
      </div>
    </div>
  );
}
