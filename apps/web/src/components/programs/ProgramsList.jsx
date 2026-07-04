import DecisionFlow from "./DecisionFlow";
import ProgramCard from "./ProgramCard";
import { Star } from "lucide-react";

export default function ProgramsList({ programs }) {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-50/50 via-pink-50/50 to-purple-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Decision Flow */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              Which Program is Right for You?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose your path based on your current health status and goals
            </p>
          </div>
          <DecisionFlow />
        </div>

        {/* All Programs Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            All Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive programs for every health transformation need
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="relative">
              {program.isFlagship && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
                    <Star className="h-3 w-3 fill-current text-yellow-300" />
                    Flagship
                  </span>
                </div>
              )}
              <ProgramCard program={program} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
