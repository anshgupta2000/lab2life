"use client";

import { Heart } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-teal-50/50 to-green-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-teal-100/50">
          <div className="mb-8">
            <Heart className="h-12 w-12 text-teal-600 mx-auto mb-4" />
            <h2 className="text-3xl font-light text-gray-900 mb-6">
              Ready for Personalized Health Guidance?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Get expert insights tailored to your unique health situation with
              our comprehensive consultation services.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="px-10 py-4 bg-[#2E7D32] text-white rounded-full hover:bg-[#00796B] transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Book A Consultation
            </a>
            <a
              href="/check-lab-report"
              className="px-10 py-4 border-2 border-teal-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/90 transition-all font-medium text-lg shadow-lg"
            >
              Check Your Lab Report
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
