"use client";
import { Shield } from "lucide-react";

export default function SleepEnvironmentSection() {
  return (
    <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-indigo-100/50">
      <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-3 rounded-full">
          <Shield className="h-6 w-6 text-purple-600" />
        </div>
        Optimize Your Sleep Environment
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            🌡️ Temperature Control
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Keep bedroom between 65-68°F (18-20°C)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Use breathable bedding materials</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Consider a fan for air circulation</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Wear light, comfortable sleepwear</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-blue-600" />
              <span>Take a warm bath/shower before bed</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            🌙 Light Management
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-purple-600" />
              <span>Use blackout curtains or eye mask</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-purple-600" />
              <span>Cover LED lights on electronics</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-purple-600" />
              <span>Install dimmer switches</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-purple-600" />
              <span>Use red-light bulbs for evening</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-purple-600" />
              <span>Get morning sunlight exposure</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-2xl border border-green-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            🔇 Sound Optimization
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Use earplugs if needed</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>White noise machine or app</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Minimize outside noise (heavy curtains)</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Turn off notifications on devices</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-green-600" />
              <span>Use airplane mode on phone</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-2xl border border-orange-200/50">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            🛏️ Comfort & Setup
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-orange-600" />
              <span>Comfortable, supportive mattress</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-orange-600" />
              <span>Appropriate pillow for sleep position</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-orange-600" />
              <span>Clean, fresh bedding</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-orange-600" />
              <span>Remove work materials from bedroom</span>
            </li>
            <li className="flex items-center gap-3">
              <input type="checkbox" className="rounded w-4 h-4 text-orange-600" />
              <span>Use bedroom only for sleep and intimacy</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
