import { Clock, ArrowRight, IndianRupee, CreditCard } from "lucide-react";

export default function TestPanelCard({ panel, onBookTest }) {
  const handlePayNow = () => {
    // Direct payment flow - redirect to pay-now page with pre-selected package
    window.location.href = `/pay-now?package=${encodeURIComponent(panel.title)}&amount=${panel.price}&type=test`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
      <div className="p-8">
        <div
          className={`${panel.color} rounded-full p-3 w-16 h-16 mb-6 flex items-center justify-center`}
        >
          <panel.icon className="h-8 w-8 text-white" />
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {panel.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4">{panel.description}</p>

        <div className="mb-6">
          <h4 className="font-medium text-gray-900 mb-2">Tests Included:</h4>
          <p className="text-gray-600 text-sm">{panel.tests}</p>
        </div>

        <div className="space-y-2 mb-6 text-sm text-gray-600">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            <span>{panel.preparation}</span>
          </div>
          <div className="flex items-center">
            <ArrowRight className="h-4 w-4 mr-2" />
            <span>Retest: {panel.frequency}</span>
          </div>
        </div>

        <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              Total Cost:
            </span>
            <div className="flex items-center text-2xl font-bold text-green-600">
              <IndianRupee className="h-5 w-5" />
              {panel.price.toLocaleString("en-IN")}
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-1">
            Includes: Tests + Analysis + Consultation
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={handlePayNow}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-6 rounded-full hover:from-green-600 hover:to-emerald-700 transition-all font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            <CreditCard className="h-4 w-4" />
            Pay ₹{panel.price.toLocaleString("en-IN")} Now
          </button>

          <button
            onClick={() => onBookTest(panel.title)}
            className="w-full bg-white border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-full hover:border-gray-400 hover:bg-gray-50 transition-all font-medium flex items-center justify-center gap-2"
          >
            <ArrowRight className="h-4 w-4" />
            Book & Pay Later
          </button>
        </div>
      </div>
    </div>
  );
}
