export default function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50/30 via-purple-50/30 to-pink-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-white/80 to-blue-50/50 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-blue-100/50">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              How Our Programs Work
            </h2>
            <p className="text-xl text-gray-600">
              A structured approach to sustainable health transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="p-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 mx-auto mb-6 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Assessment
              </h3>
              <p className="text-gray-600 text-sm">
                Comprehensive health assessment including lab analysis and
                lifestyle evaluation.
              </p>
            </div>

            <div className="text-center">
              <div className="p-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 w-16 h-16 mx-auto mb-6 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Personalization
              </h3>
              <p className="text-gray-600 text-sm">
                Customized program design based on your unique health profile
                and goals.
              </p>
            </div>

            <div className="text-center">
              <div className="p-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 mx-auto mb-6 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Implementation
              </h3>
              <p className="text-gray-600 text-sm">
                Guided implementation with weekly check-ins and ongoing
                support.
              </p>
            </div>

            <div className="text-center">
              <div className="p-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 w-16 h-16 mx-auto mb-6 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Transformation
              </h3>
              <p className="text-gray-600 text-sm">
                Measurable results with improved health markers and
                sustainable lifestyle changes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
