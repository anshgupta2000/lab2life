import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useParallax, useRevealOnScroll } from "../../hooks/useParallax";

export default function ProgramsPreview({ programs }) {
  // Parallax and reveal effects
  const { elementRef: sectionRef, isVisible: sectionVisible } =
    useRevealOnScroll(0.1);
  const { elementRef: titleRef, offset: titleOffset } = useParallax(0.2);
  const { elementRef: programsRef, isVisible: programsVisible } =
    useRevealOnScroll(0.2);
  const { elementRef: ctaRef, isVisible: ctaVisible } = useRevealOnScroll(0.3);

  return (
    <section
      ref={sectionRef}
      className="pt-16 pb-20 bg-gradient-to-r from-blue-50/30 via-purple-50/30 to-pink-50/30 relative overflow-hidden"
      data-section="programs"
    >
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-25"
          style={{
            transform: `translateY(${titleOffset * 0.3}px) translateX(${titleOffset * 0.1}px)`,
          }}
        />
        <div
          className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full blur-3xl opacity-30"
          style={{
            transform: `translateY(${titleOffset * -0.4}px) translateX(${titleOffset * -0.1}px)`,
          }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-48 h-48 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full blur-2xl opacity-20"
          style={{
            transform: `translateY(${titleOffset * 0.5}px) rotate(${titleOffset * 0.1}deg)`,
          }}
        />
      </div>

      {/* Subtle separator line */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-purple-300/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            sectionVisible
              ? "opacity-100 transform translate-y-0"
              : "opacity-0 transform translate-y-8"
          }`}
          style={{ transform: `translateY(${titleOffset * 0.1}px)` }}
        >
          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200/50 text-blue-700 rounded-full text-sm font-medium shadow-sm">
              Our Signature Programs
            </span>
          </div>
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Evidence-Based Health Transformation
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Personalized pathways designed by our board-certified lifestyle
            medicine physicians
          </p>
        </div>

        <div
          ref={programsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        >
          {programs.map((program, index) => (
            <a
              key={index}
              href={program.link}
              className={`group bg-gradient-to-br ${program.gradient} backdrop-blur-sm rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border border-white/50 shadow-lg ${
                programsVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: `${300 + index * 150}ms`,
                transform: programsVisible
                  ? `translateY(${titleOffset * 0.05}px)`
                  : "translateY(32px)",
              }}
            >
              <div className="flex items-start">
                <div
                  className={`p-4 rounded-2xl bg-white/60 backdrop-blur-sm ${program.iconColor} mr-6 shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                >
                  <program.icon className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <div className="flex items-center text-purple-600 font-medium group-hover:gap-2 transition-all">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div
          ref={ctaRef}
          className={`text-center transition-all duration-1000 ease-out ${
            ctaVisible
              ? "opacity-100 transform translate-y-0"
              : "opacity-0 transform translate-y-8"
          }`}
        >
          <a
            href="/programs"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-full hover:from-gray-900 hover:to-black transition-all font-medium gap-2 shadow-xl hover:scale-105"
            style={{ transform: `translateY(${titleOffset * 0.03}px)` }}
          >
            View All Programs
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
