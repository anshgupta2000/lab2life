"use client";
import { AlertTriangle } from "lucide-react";

export default function ProfessionalHelpSection() {
  return (
    <section className="bg-gradient-to-r from-red-50 to-pink-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-red-200/50">
      <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
        <div className="bg-gradient-to-r from-red-100 to-pink-100 p-3 rounded-full">
          <AlertTriangle className="h-6 w-6 text-red-600" />
        </div>
        When to Seek Professional Help
      </h2>

      <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          See a Healthcare Provider If:
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              Loud snoring or gasping during sleep
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              Chronic insomnia lasting more than 3 months
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              Excessive daytime sleepiness despite adequate sleep
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              Unusual behaviors during sleep (sleepwalking, talking, etc.)
            </li>
          </ul>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              Sleep issues significantly impact daily functioning
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              Restless legs or periodic limb movements
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              No improvement after 4-6 weeks of consistent sleep hygiene
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
