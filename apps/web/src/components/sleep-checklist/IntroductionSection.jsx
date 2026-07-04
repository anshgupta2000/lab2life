"use client";
import { Moon, Shield, CheckCircle } from "lucide-react";

export default function IntroductionSection() {
  return (
    <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-indigo-100/50">
      <h2 className="text-3xl font-light text-gray-900 mb-6 flex items-center gap-3">
        <div className="bg-gradient-to-r from-blue-100 to-cyan-100 p-3 rounded-full">
          <Moon className="h-6 w-6 text-blue-600" />
        </div>
        Why Sleep Quality Matters
      </h2>
      <p className="text-gray-700 leading-relaxed mb-6 text-lg">
        Quality sleep is one of the most powerful tools for health
        optimization. During sleep, your body repairs tissues,
        consolidates memories, regulates hormones, and strengthens the
        immune system. Poor sleep affects every aspect of your health,
        from lab values to mental clarity.
      </p>
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200/50">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5 text-blue-600" />
          Sleep Impacts Your Lab Values
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Blood Sugar:</strong> Poor sleep increases insulin
                resistance and glucose levels
              </div>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Cortisol:</strong> Sleep deprivation elevates
                stress hormones
              </div>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Inflammation:</strong> Inadequate sleep increases
                inflammatory markers like CRP
              </div>
            </li>
          </ul>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Immune Function:</strong> Sleep loss weakens
                immune response and antibody production
              </div>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Growth Hormone:</strong> Deep sleep is crucial for
                growth hormone release
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
