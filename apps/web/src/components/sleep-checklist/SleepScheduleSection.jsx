"use client";
import { Clock } from "lucide-react";

export default function SleepScheduleSection() {
  return (
    <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-indigo-100/50">
      <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
        <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-3 rounded-full">
          <Clock className="h-6 w-6 text-amber-600" />
        </div>
        Establish Consistent Sleep Schedule
      </h2>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-200/50 mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
          Ideal Sleep Timeline
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-yellow-100 to-amber-100 p-6 rounded-2xl text-center border border-yellow-200/50">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">
              3+ Hours Before Bed
            </h4>
            <p className="text-gray-700">
              Last large meal, stop intense exercise
            </p>
          </div>
          <div className="bg-gradient-to-r from-orange-100 to-red-100 p-6 rounded-2xl text-center border border-orange-200/50">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">
              2 Hours Before
            </h4>
            <p className="text-gray-700">
              Dim lights, start wind-down routine
            </p>
          </div>
          <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-6 rounded-2xl text-center border border-blue-200/50">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">
              1 Hour Before
            </h4>
            <p className="text-gray-700">
              No screens, relaxation activities
            </p>
          </div>
          <div className="bg-gradient-to-r from-green-100 to-teal-100 p-6 rounded-2xl text-center border border-green-200/50">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">
              Bedtime
            </h4>
            <p className="text-gray-700">
              Same time every night, even weekends
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Sleep Schedule Checklist
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Go to bed at the same time every night</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Wake up at the same time every morning</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Maintain schedule on weekends (±1 hour max)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Get 7-9 hours of sleep opportunity</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Avoid "catching up" with long weekend sleeps</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Sleep Debt Recovery
          </h3>
          <p className="text-gray-700 mb-4">
            If you're chronically sleep deprived:
          </p>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>
                Gradually increase sleep by 15-30 min earlier bedtime
              </span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Prioritize consistency over "catching up"</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Avoid long daytime naps (max 20-30 min)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Be patient - recovery takes 1-2 weeks</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
