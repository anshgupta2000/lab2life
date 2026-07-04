import {
  FlaskConical,
  ArrowRight,
  Target,
  TrendingUp,
  Heart,
  Zap,
  CheckCircle2,
  Microscope,
  Activity,
  Sparkles,
  TestTube,
} from "lucide-react";

export default function LabToLifeSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-teal-50/30 to-cyan-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-100 to-cyan-100 border border-teal-200/50 text-teal-700 rounded-full text-base font-medium shadow-sm mb-6">
            <FlaskConical className="h-4 w-4 mr-2" />
            Transform Your Health from Lab to Life
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
            Your Lab Reports Hold the
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 font-medium">
              {" "}
              Key to Wellness
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Most people get their lab results and wonder "what do these numbers
            really mean?" At Lab2Life, we bridge that gap by transforming
            complex medical data into personalized lifestyle changes that create
            lasting health transformations.
          </p>
        </div>

        {/* The Lab2Life Process */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Step 1 - Lab Analysis */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-blue-100/50 hover:shadow-xl transition-all duration-300 h-full">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mb-6 mx-auto">
                <Microscope className="h-8 w-8 text-white" />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Lab Analysis
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our board-certified pathologists decode your lab reports,
                  identifying hidden patterns and root causes that traditional
                  medicine often misses.
                </p>
                <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-blue-100/50">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-700">
                      Complete Blood Panel Review
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-700">
                      Nutrient Deficiency Analysis
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-700">
                      Inflammatory Marker Assessment
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Arrow connector */}
            <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
              <div className="bg-white rounded-full p-2 shadow-lg border-2 border-teal-100">
                <ArrowRight className="h-6 w-6 text-teal-500" />
              </div>
            </div>
          </div>

          {/* Step 2 - Lifestyle Medicine */}
          <div className="relative">
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-teal-100/50 hover:shadow-xl transition-all duration-300 h-full">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mb-6 mx-auto">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Lifestyle Medicine
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  IBLM-certified physicians create personalized protocols that
                  address nutrition, movement, stress, sleep, and mindset for
                  holistic healing.
                </p>
                <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-teal-100/50">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                    <span className="text-sm font-semibold text-gray-700">
                      Personalized Nutrition Plans
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                    <span className="text-sm font-semibold text-gray-700">
                      Movement & Exercise Protocols
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                    <span className="text-sm font-semibold text-gray-700">
                      Stress & Sleep Optimization
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Arrow connector */}
            <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
              <div className="bg-white rounded-full p-2 shadow-lg border-2 border-teal-100">
                <ArrowRight className="h-6 w-6 text-teal-500" />
              </div>
            </div>
          </div>

          {/* Step 3 - Life Transformation */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-green-100/50 hover:shadow-xl transition-all duration-300 h-full">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-6 mx-auto">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Life Transformation
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Experience measurable improvements in energy, vitality, and
                overall well-being as your lab numbers and life quality
                transform together.
              </p>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-green-100/50">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-semibold text-gray-700">
                    Improved Energy & Vitality
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-semibold text-gray-700">
                    Better Lab Results
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-semibold text-gray-700">
                    Sustainable Wellness
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What Makes Us Different */}
        <div className="bg-gradient-to-r from-white/90 to-teal-50/50 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-teal-100/50 mb-16">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-semibold text-gray-900 mb-4 flex items-center justify-center gap-3">
              <Sparkles className="h-8 w-8 text-teal-500" />
              What Makes Lab2Life Different
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Unlike traditional healthcare that treats symptoms, we identify
              and address root causes through the powerful combination of
              laboratory science and lifestyle medicine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-teal-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <FlaskConical className="h-8 w-8 text-teal-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Science-Based
              </h4>
              <p className="text-gray-600 text-sm">
                Every recommendation backed by laboratory evidence and clinical
                research
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Personalized</h4>
              <p className="text-gray-600 text-sm">
                Tailored protocols based on your unique lab profile and health
                goals
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Activity className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Holistic</h4>
              <p className="text-gray-600 text-sm">
                Addresses all aspects of health: nutrition, movement, stress,
                and sleep
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Sustainable</h4>
              <p className="text-gray-600 text-sm">
                Long-term lifestyle changes that create lasting health
                transformations
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="mb-6">
            <p className="text-2xl text-gray-600 mb-4">
              Ready to discover what your lab results really mean?
            </p>
            <p className="text-lg text-gray-500">
              Join those who've transformed their health through our
              lab-to-lifestyle approach
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/get-in-touch"
              className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-semibold text-lg shadow-xl gap-2"
            >
              Get Your Free Lab Analysis
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="/check-lab-report"
              className="inline-flex items-center px-10 py-4 border-2 border-teal-200 bg-white/80 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/90 transition-all font-semibold text-lg shadow-lg gap-2"
            >
              Upload Your Lab Report
              <FlaskConical className="h-5 w-5" />
            </a>
            <a
              href="/book-a-test"
              className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-semibold text-lg shadow-xl gap-2"
            >
              Book a Test
              <TestTube className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
