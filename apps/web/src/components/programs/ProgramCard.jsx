import { ArrowRight, Clock, CheckCircle } from "lucide-react";

export default function ProgramCard({ program }) {
  const Icon = program.icon;

  return (
    <div className="group relative">
      {/* Floating Background Glow Effect - Updated to teal/green */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-teal-500/10 via-green-500/10 to-blue-500/10 transform scale-95 opacity-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 -z-10 blur-2xl"></div>

      <div
        className={`relative bg-gradient-to-br ${program.gradient} backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-700 ease-out hover:scale-105 hover:border-teal-200/70 ${program.isHealthy ? "ring-2 ring-blue-200 hover:ring-blue-300" : ""}`}
      >
        {/* Animated Background Overlay - Updated to teal/green */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Floating Decorative Elements - Updated colors */}
        <div className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-teal-400 to-green-400 rounded-full opacity-30 group-hover:opacity-80 transform group-hover:scale-150 group-hover:animate-pulse transition-all duration-500"></div>
        <div className="absolute bottom-6 left-6 w-2 h-2 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full opacity-30 group-hover:opacity-80 transform group-hover:scale-125 transition-all duration-700 delay-100"></div>
        <div className="absolute top-12 left-8 w-1.5 h-1.5 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-30 group-hover:opacity-70 transform group-hover:scale-110 transition-all duration-600 delay-200"></div>

        <div className="relative z-10 p-6 md:p-8">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div
              className={`p-3 md:p-4 rounded-2xl bg-white/60 backdrop-blur-sm ${program.iconColor} shadow-sm group-hover:bg-white/80 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
            >
              <Icon className="h-6 w-6 md:h-8 md:w-8 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="text-right group-hover:translate-x-1 transition-transform duration-300">
              <div className="text-xs md:text-sm text-gray-600 mb-1 group-hover:text-gray-700 transition-colors duration-300">
                Duration
              </div>
              <div className="text-xs md:text-sm font-medium text-gray-900 flex items-center group-hover:text-teal-700 transition-colors duration-300">
                <Clock className="h-3 w-3 md:h-4 md:w-4 mr-1 group-hover:animate-pulse" />
                {program.duration}
              </div>
            </div>
          </div>

          <div className="mb-4 md:mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-block bg-white/60 backdrop-blur-sm text-gray-700 text-xs font-medium px-2 md:px-3 py-1 rounded-full border border-gray-200/50 group-hover:bg-white/80 group-hover:scale-105 group-hover:border-teal-200 transition-all duration-300">
                {program.category}
              </span>
              {program.isHealthy && (
                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full group-hover:bg-blue-200 group-hover:scale-105 transition-all duration-300 delay-75">
                  Preventive
                </span>
              )}
              {program.isFlagship && (
                <span className="inline-block bg-gradient-to-r from-teal-100 to-green-100 text-teal-700 text-xs font-medium px-2 py-1 rounded-full group-hover:scale-105 transition-all duration-300 delay-75">
                  Flagship
                </span>
              )}
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 md:mb-3 group-hover:text-teal-700 group-hover:translate-x-1 transition-all duration-300">
              {program.title}
            </h3>
            <p className="text-sm md:text-base text-gray-600 mb-3 md:mb-4 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
              {program.description}
            </p>

            {/* Program Features */}
            {program.features && (
              <div className="mb-4 space-y-1.5 md:space-y-2">
                <div className="text-xs md:text-sm font-medium text-gray-700 mb-2">
                  What's included:
                </div>
                {program.features.slice(0, 4).map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                    style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                  >
                    <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-500 flex-shrink-0" />
                    <span className="text-xs md:text-sm text-gray-600">
                      {feature}
                    </span>
                  </div>
                ))}
                {program.features.length > 4 && (
                  <div className="text-xs text-gray-500 ml-5">
                    +{program.features.length - 4} more features
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-white/50 pt-4 md:pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-base md:text-lg font-semibold text-gray-900 group-hover:text-teal-700 group-hover:scale-105 transition-all duration-300">
                {program.price}
              </div>
              {program.tier && (
                <div className="text-xs md:text-sm text-gray-500 bg-white/50 px-2 py-1 rounded-full">
                  Tier {program.tier}
                </div>
              )}
            </div>

            <a
              href={program.link}
              className="block w-full py-3 md:py-3.5 bg-white/70 backdrop-blur-sm text-gray-900 text-center rounded-full hover:bg-[#2E7D32] hover:text-white transition-all duration-500 font-medium group-hover:shadow-xl group-hover:scale-105 group-hover:translate-y-1 flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <span className="group-hover:font-semibold transition-all duration-300">
                {program.price === "Contact for Pricing"
                  ? "Learn More & Contact"
                  : "Learn More"}
              </span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" />
            </a>
          </div>
        </div>

        {/* Animated Border Glow Effect - Updated to teal/green */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-teal-500/20 via-green-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"></div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-8px) rotate(2deg); }
          66% { transform: translateY(-4px) rotate(-1deg); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .group:hover .floating-element {
          animation: float 4s ease-in-out infinite;
        }
        
        .group:hover::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(20, 184, 166, 0.1),
            transparent
          );
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
          border-radius: 1.5rem;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
