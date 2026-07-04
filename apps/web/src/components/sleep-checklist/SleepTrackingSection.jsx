"use client";
import { Calendar, CheckCircle } from "lucide-react";

export default function SleepTrackingSection() {
  return (
    <section className="bg-gradient-to-r from-indigo-50 to-purple-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-indigo-200/50">
      <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
        <div className="bg-gradient-to-r from-indigo-100 to-purple-100 p-3 rounded-full">
          <Calendar className="h-6 w-6 text-indigo-600" />
        </div>
        Track Your Sleep Progress
      </h2>

      <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Sleep Log Template
        </h3>
        <p className="text-gray-700 mb-6">
          Track these metrics for 1-2 weeks to identify patterns:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 text-lg">
              Bedtime Routine:
            </h4>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-indigo-500" />
                <span>Bedtime</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-indigo-500" />
                <span>Time to fall asleep</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-indigo-500" />
                <span>Number of night wakings</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-indigo-500" />
                <span>Wake-up time</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-indigo-500" />
                <span>Total sleep time</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 text-lg">
              Daily Factors:
            </h4>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-purple-500" />
                <span>Caffeine timing/amount</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-purple-500" />
                <span>Exercise timing</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-purple-500" />
                <span>Stress level (1-10)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-purple-500" />
                <span>Screen time before bed</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-purple-500" />
                <span>Morning energy level (1-10)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
