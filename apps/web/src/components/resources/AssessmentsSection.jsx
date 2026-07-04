import { Clock } from "lucide-react";

function AssessmentCard({ assessment }) {
  return (
    <div
      className={`bg-gradient-to-br ${assessment.gradient} backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]`}
    >
      <div className="text-center">
        <div
          className={`rounded-2xl p-4 mx-auto mb-6 w-16 h-16 flex items-center justify-center bg-white/60 backdrop-blur-sm ${assessment.iconColor} shadow-sm`}
        >
          <assessment.icon className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {assessment.title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          {assessment.description}
        </p>
        <div className="flex items-center justify-center space-x-6 mb-6 text-gray-600 text-sm">
          <div className="bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full">
            {assessment.questions}
          </div>
          <div className="flex items-center bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full">
            <Clock className="h-4 w-4 mr-1" />
            {assessment.time}
          </div>
        </div>
        <a
          href={assessment.link}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium inline-block shadow-xl"
        >
          Take Assessment
        </a>
      </div>
    </div>
  );
}

export default function AssessmentsSection({ assessments }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {assessments.map((assessment, index) => (
        <AssessmentCard key={index} assessment={assessment} />
      ))}
    </div>
  );
}
