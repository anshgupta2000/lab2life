"use client";
import { Sun } from "lucide-react";

export default function DaytimeHabitsSection() {
  return (
    <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-indigo-100/50">
      <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
        <div className="bg-gradient-to-r from-yellow-100 to-amber-100 p-3 rounded-full">
          <Sun className="h-6 w-6 text-yellow-600" />
        </div>
        Daytime Habits for Better Sleep
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-2xl border border-yellow-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            ☀️ Light Exposure
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-yellow-600" />
              <span>Get bright light within 30 min of waking</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-yellow-600" />
              <span>Spend time outdoors daily (even when cloudy)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-yellow-600" />
              <span>Use bright workspace lighting</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-yellow-600" />
              <span>Avoid sunglasses in morning (unless driving)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-yellow-600" />
              <span>Dim lights 2 hours before bedtime</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            💪 Exercise & Activity
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>
                Get regular exercise (but not 3 hours before bed)
              </span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Take short walks throughout day</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Avoid being sedentary all day</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Stretch or do yoga in the morning</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>End workouts at least 3 hours before bed</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-2xl border border-green-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            🍃 Caffeine & Nutrition
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>No caffeine after 2 PM (or 8 hours before bed)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Avoid large meals 3 hours before sleep</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Light snack if hungry (banana, almonds)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Limit alcohol (affects sleep quality)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Stay hydrated but reduce fluids before bed</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
