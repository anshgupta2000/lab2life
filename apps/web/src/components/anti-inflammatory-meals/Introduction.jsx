import { Flame, Shield, CheckCircle } from "lucide-react";

export function Introduction({ benefits }) {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
      <h2 className="text-3xl font-light text-gray-800 mb-8 text-center">
        Why Anti-Inflammatory Eating Matters
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="bg-gradient-to-r from-green-100 to-teal-100 p-3 rounded-full w-fit mb-4">
            <Flame className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Chronic inflammation is linked to:
          </h3>
          <ul className="space-y-2 text-gray-600">
            <li>• Heart disease and cardiovascular issues</li>
            <li>• Arthritis and joint pain</li>
            <li>• Type 2 diabetes</li>
            <li>• Autoimmune disorders</li>
            <li>• Digestive problems</li>
            <li>• Mental health challenges</li>
          </ul>
        </div>
        <div>
          <div className="bg-gradient-to-r from-teal-100 to-blue-100 p-3 rounded-full w-fit mb-4">
            <Shield className="h-6 w-6 text-teal-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            What You'll Experience:
          </h3>
          <div className="space-y-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center">
                <div className="bg-gradient-to-r from-green-400 to-teal-400 rounded-full p-1 mr-3 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-white" />
                </div>
                <span className="text-gray-600">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
