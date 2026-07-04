"use client";
import { ArrowLeft, Moon, Download } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="pt-16 pb-12 px-4 sm:px-6 relative overflow-hidden no-print">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-teal-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-green-200/20 to-teal-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <a
          href="/resources"
          className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-teal-200/50 text-teal-700 rounded-full text-sm font-medium shadow-sm hover:bg-white/80 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Resources
        </a>

        <div className="text-center mb-12">
          <div className="bg-gradient-to-r from-teal-100 to-blue-100 backdrop-blur-sm rounded-2xl p-4 w-fit mx-auto mb-6 shadow-lg">
            <Moon className="h-12 w-12 text-teal-600" />
          </div>
          <h1 className="text-4xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
            Sleep Optimization
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 font-medium">
              Checklist
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Complete guide to improving sleep quality and recovery for optimal
            health and wellbeing.
          </p>
          <button className="px-8 py-4 bg-[#2E7D32] text-white rounded-full hover:bg-[#00796B] transition-all hover:scale-105 font-medium text-lg shadow-xl flex items-center gap-2 mx-auto">
            <Download className="h-5 w-5" />
            Download Checklist
          </button>
        </div>
      </div>
    </section>
  );
}
