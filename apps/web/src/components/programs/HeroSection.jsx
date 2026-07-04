import { Award, Target } from "lucide-react";
import BrandName from "@/components/BrandName";

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-teal-200/30 to-cyan-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-teal-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-8">
          <BrandName
            size="large"
            className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 tracking-wide"
          />
        </div>

        <div className="mb-8">
          <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-100 to-cyan-100 border border-teal-200/50 text-teal-700 rounded-full text-sm font-medium shadow-sm">
            <Award className="h-4 w-4 mr-2" />
            Evidence-Based Lifestyle Medicine Programs
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-8 leading-tight">
          Find Your Perfect
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 font-medium">
            Health Program
          </span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
          Take our health assessment to discover which personalized program will
          best transform your health and wellbeing.
        </p>

        {/* Primary CTA - Health Assessment */}
        <div className="mb-8">
          <a
            href="/assessments/stress-lifestyle"
            className="inline-flex items-center px-12 py-5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium text-xl shadow-2xl"
          >
            <Target className="h-6 w-6 mr-3" />
            Find My Perfect Program
          </a>
        </div>

        {/* Secondary CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/get-in-touch"
            className="px-8 py-3 border-2 border-teal-300 text-teal-700 rounded-full hover:bg-teal-50 transition-all font-medium shadow-sm"
          >
            Book Free Consultation
          </a>
          <a
            href="/downloads/comprehensive-program-guide"
            className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition-all font-medium shadow-sm"
          >
            Download Program Guide
          </a>
        </div>
      </div>
    </section>
  );
}
