import { ArrowRight, Star, Clock, Target, Award } from "lucide-react";

export default function FlagshipProgramCard({ program }) {
  const Icon = program.icon;

  return (
    <div className="max-w-4xl mx-auto mb-16">
      <div
        className={`group bg-gradient-to-br ${program.gradient} backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] relative`}
      >
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
          <span className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2">
            <Star className="h-4 w-4 fill-current text-yellow-300" />
            {program.badge}
          </span>
        </div>

        <div className="p-12">
          <div className="text-center mb-8">
            <div
              className={`p-6 rounded-3xl bg-white/60 backdrop-blur-sm ${program.iconColor} shadow-sm w-fit mx-auto mb-6`}
            >
              <Icon className="h-12 w-12" />
            </div>

            <h3 className="text-4xl font-semibold text-gray-900 mb-4">
              {program.title}
            </h3>
            <p className="text-xl text-teal-600 font-medium mb-4">
              {program.description}
            </p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
              {program.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4 bg-white/50 rounded-2xl">
              <Clock className="h-6 w-6 mx-auto mb-2 text-teal-600" />
              <div className="font-semibold text-gray-900">
                {program.duration}
              </div>
              <div className="text-sm text-gray-600">Duration</div>
            </div>
            <div className="text-center p-4 bg-white/50 rounded-2xl">
              <Target className="h-6 w-6 mx-auto mb-2 text-purple-600" />
              <div className="font-semibold text-gray-900">
                {program.category}
              </div>
              <div className="text-sm text-gray-600">Program Type</div>
            </div>
            <div className="text-center p-4 bg-white/50 rounded-2xl">
              <Award className="h-6 w-6 mx-auto mb-2 text-orange-600" />
              <div className="font-semibold text-gray-900">
                ACT + Lifestyle
              </div>
              <div className="text-sm text-gray-600">Methodology</div>
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-purple-600 mb-4">
              {program.price}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={program.link}
              className="px-10 py-4 bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-full hover:from-teal-600 hover:to-purple-600 transition-all hover:scale-105 font-semibold text-lg shadow-xl flex items-center justify-center gap-2"
            >
              Explore Reset & Rise
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="/get-in-touch"
              className="px-10 py-4 border-2 border-teal-300 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-400 hover:bg-white/90 transition-all font-semibold text-lg shadow-lg"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
