import { ArrowLeft, TestTube, CreditCard } from "lucide-react";
import BrandName from "../BrandName";

export default function HeroBanner({ onBookTestClick }) {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* LAB2LIFE Branding */}
        <div className="mb-8">
          <BrandName
            size="large"
            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 tracking-wide"
          />
        </div>

        <a
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </a>

        <h1 className="text-5xl md:text-6xl font-light text-gray-800 mb-8 leading-tight">
          Your Healing Begins with{" "}
          <span className="text-[#28a745] font-medium">Insight</span>
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Know your numbers, decode your health, and create a personalized
          lifestyle plan. Lab-backed lifestyle, finally.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onBookTestClick}
            className="bg-[#28a745] text-white px-12 py-4 rounded-full hover:bg-green-600 transition-colors font-medium text-lg inline-flex items-center justify-center"
          >
            <TestTube className="h-5 w-5 mr-3" />
            Book My Test Now
          </button>
          <a
            href="/pay-now"
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-12 py-4 rounded-full hover:from-blue-600 hover:to-blue-700 transition-colors font-medium text-lg inline-flex items-center justify-center shadow-lg"
          >
            <CreditCard className="h-5 w-5 mr-3" />
            Pay Now
          </a>
        </div>
      </div>
    </section>
  );
}
