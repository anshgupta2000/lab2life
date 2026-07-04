import { ArrowLeft, ArrowRight } from "lucide-react";
import BrandName from "../BrandName";

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-teal-200/30 to-green-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-teal-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* LAB2LIFE Branding */}
        <div className="mb-8">
          <BrandName
            size="large"
            className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-green-600 to-blue-600 tracking-wide"
          />
        </div>

        <a
          href="/"
          className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-teal-200/50 text-teal-700 rounded-full text-sm font-medium shadow-sm hover:bg-white/80 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </a>

        <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-8 leading-tight">
          Health
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
            Resources
          </span>
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
          Evidence-based articles, free downloads, and assessment tools to
          support your health journey.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="/get-in-touch"
            className="px-8 py-4 bg-[#2E7D32] text-white rounded-full hover:bg-[#00796B] transition-all hover:scale-105 font-medium text-lg shadow-xl flex items-center justify-center gap-2"
          >
            Get Consultation
            <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href="/assessments/metabolic-health"
            className="px-8 py-4 border-2 border-teal-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/80 transition-all font-medium text-lg shadow-lg"
          >
            Take Assessment
          </a>
        </div>
      </div>
    </section>
  );
}
