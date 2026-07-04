import { CheckCircle } from "lucide-react";
import { benefits } from "@/data/nourishing-soup-recipes";

export default function BenefitsSection() {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
      <h3 className="text-2xl font-light text-gray-800 mb-8 text-center">
        Health Benefits You'll Experience
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-center">
            <div className="bg-gradient-to-r from-green-400 to-emerald-400 rounded-full p-1 mr-3 flex-shrink-0">
              <CheckCircle className="h-4 w-4 text-white" />
            </div>
            <span className="text-gray-700">{benefit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
