import { CheckCircle } from "lucide-react";

export default function SuccessTips() {
  return (
    <section className="bg-gradient-to-r from-teal-50 to-blue-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-teal-200/50">
      <h2 className="text-3xl font-light text-gray-900 mb-8">
        Tips for Success
      </h2>
      <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl">
        <ul className="space-y-4 text-gray-700">
          <li className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Meal Prep:</strong> Prepare quinoa, roasted vegetables,
              and spice blends in advance
            </div>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Hydration:</strong> Drink plenty of water and herbal teas
              throughout the day
            </div>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Quality Matters:</strong> Choose organic produce when
              possible, especially for the "dirty dozen"
            </div>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Listen to Your Body:</strong> Pay attention to how
              different foods make you feel
            </div>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Be Flexible:</strong> Adapt recipes based on seasonal
              availability and personal preferences
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
