import { TestTube, Users, Heart, Award } from "lucide-react";

export default function ProgramBenefits() {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-50/50 to-pink-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border border-purple-100/50">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              What Makes Our Programs Different?
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive, personalized, and results-driven approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 w-fit mx-auto mb-6 shadow-sm">
                <TestTube className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Lab-Based Insights
              </h3>
              <p className="text-gray-600 text-sm">
                Every program is backed by comprehensive lab analysis and
                personalized recommendations.
              </p>
            </div>

            <div className="text-center">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 w-fit mx-auto mb-6 shadow-sm">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Expert Guidance
              </h3>
              <p className="text-gray-600 text-sm">
                Direct access to our team of experienced doctors and lifestyle
                medicine practitioners.
              </p>
            </div>

            <div className="text-center">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 w-fit mx-auto mb-6 shadow-sm">
                <Heart className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Holistic Approach
              </h3>
              <p className="text-gray-600 text-sm">
                We address root causes, not just symptoms, through lifestyle
                medicine principles.
              </p>
            </div>

            <div className="text-center">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 w-fit mx-auto mb-6 shadow-sm">
                <Award className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Science-Based
              </h3>
              <p className="text-gray-600 text-sm">
                Our programs are built on the latest research in lifestyle
                medicine and evidence-based interventions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
