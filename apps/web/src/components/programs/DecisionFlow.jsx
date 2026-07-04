import { Target, TestTube, Users } from "lucide-react";

export default function DecisionFlow() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gradient-to-br from-white/90 to-teal-50/50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-teal-100/50">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Choose Your Health Journey
          </h3>
          <p className="text-gray-600">
            Select the path that best matches your current health goals and
            needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Option 1: Health Assessment */}
          <div className="p-6 bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl border border-teal-200/50 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Target className="h-6 w-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              "I'm not sure what I need"
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              Take our assessment to find your perfect program match
            </p>
            <a
              href="/assessments/stress-lifestyle"
              className="block w-full py-3 bg-gradient-to-r from-teal-500 to-purple-500 text-white text-center rounded-full hover:from-teal-600 hover:to-purple-600 transition-all font-medium shadow-lg"
            >
              → Take Health Assessment
            </a>
          </div>

          {/* Option 2: Flagship Program */}
          <div className="p-6 bg-gradient-to-br from-purple-50 to-orange-50 rounded-2xl border border-purple-200/50 text-center relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Most Popular
              </span>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              "I want complete transformation"
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              3-month flagship program for body, mind & spirit
            </p>
            <a
              href="/programs/reset-and-rise"
              className="block w-full py-3 bg-gradient-to-r from-purple-500 to-orange-500 text-white text-center rounded-full hover:from-purple-600 hover:to-orange-600 transition-all font-medium shadow-lg"
            >
              → Reset & Rise Program
            </a>
          </div>

          {/* Option 3: Quick Check */}
          <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-200/50 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <TestTube className="h-6 w-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              "I just want my labs analyzed"
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              Professional blood work analysis with actionable insights
            </p>
            <a
              href="/programs/blood-report"
              className="block w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center rounded-full hover:from-blue-600 hover:to-purple-600 transition-all font-medium shadow-lg"
            >
              → Blood Report Analysis
            </a>
          </div>
        </div>

        {/* Bottom CTA for consultation */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Still unsure? Book a free 15-minute consultation
          </p>
          <a
            href="/get-in-touch"
            className="inline-flex items-center px-6 py-3 border-2 border-teal-300 text-teal-700 rounded-full hover:bg-teal-50 transition-all font-medium"
          >
            📞 Book Free Call
          </a>
        </div>
      </div>
    </div>
  );
}
