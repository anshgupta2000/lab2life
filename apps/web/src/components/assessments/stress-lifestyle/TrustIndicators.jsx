import { Users, Shield, Award, Clock } from "lucide-react";

export default function TrustIndicators({ variant = "landing" }) {
  if (variant === "questionnaire") {
    return (
      <div className="bg-white/60 backdrop-blur-sm py-12 border-t border-purple-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>7-8 Minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <span>Expert Developed</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default landing variant
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-100">
      <div className="flex items-center justify-center gap-12 text-gray-500">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          <span className="font-medium">100% Private & Secure</span>
        </div>
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5" />
          <span className="font-medium">Clinically Validated</span>
        </div>
      </div>
    </div>
  );
}
