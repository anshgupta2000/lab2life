import {
  FileSearch,
  Heart,
  Brain,
  Utensils,
  Moon,
  Activity,
  Users,
  MessageCircle,
  Target,
  Stethoscope,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { useParallax, useRevealOnScroll } from "../../hooks/useParallax";

export default function ServicesSection() {
  // Parallax and reveal effects
  const { elementRef: sectionRef, isVisible: sectionVisible } =
    useRevealOnScroll(0.1);
  const { elementRef: titleRef, offset: titleOffset } = useParallax(0.2);
  const { elementRef: centralRef, isVisible: centralVisible } =
    useRevealOnScroll(0.2);
  const { elementRef: cardsRef, isVisible: cardsVisible } =
    useRevealOnScroll(0.3);
  const { elementRef: ctaRef, isVisible: ctaVisible } = useRevealOnScroll(0.2);

  const services = [
    {
      title: "Lab Report Analysis",
      description:
        "Comprehensive interpretation of your blood work and biomarkers",
      icon: FileSearch,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      title: "Root Cause Analysis",
      description: "Identifying underlying factors behind your health concerns",
      icon: Target,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
    },
    {
      title: "Personalized Nutrition",
      description: "Tailored dietary plans based on your unique health profile",
      icon: Utensils,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
    },
    {
      title: "Metabolic Health",
      description:
        "Optimizing your body's energy production and hormone balance",
      icon: Activity,
      color: "from-orange-500 to-orange-600",
      bgColor: "from-orange-50 to-orange-100",
    },
    {
      title: "Stress Management",
      description:
        "Evidence-based techniques for mental and emotional wellness",
      icon: Brain,
      color: "from-indigo-500 to-indigo-600",
      bgColor: "from-indigo-50 to-indigo-100",
    },
    {
      title: "Sleep Optimization",
      description: "Improving sleep quality for better recovery and health",
      icon: Moon,
      color: "from-violet-500 to-violet-600",
      bgColor: "from-violet-50 to-violet-100",
    },
    {
      title: "Health Assessments",
      description: "Comprehensive evaluations of your current wellness status",
      icon: Stethoscope,
      color: "from-teal-500 to-teal-600",
      bgColor: "from-teal-50 to-teal-100",
    },
    {
      title: "Ongoing Support",
      description:
        "Continuous guidance throughout your health transformation journey",
      icon: Users,
      color: "from-pink-500 to-pink-600",
      bgColor: "from-pink-50 to-pink-100",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden"
      data-section="services"
    >
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-40"
          style={{
            transform: `translateY(${titleOffset * 0.3}px) translateX(${titleOffset * 0.1}px)`,
          }}
        />
        <div
          className="absolute bottom-40 right-20 w-80 h-80 bg-pink-100 rounded-full blur-3xl opacity-40"
          style={{
            transform: `translateY(${titleOffset * -0.4}px) translateX(${titleOffset * -0.1}px)`,
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30"
          style={{
            transform: `translate(-50%, -50%) translateY(${titleOffset * 0.2}px)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header with Reveal Animation */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            sectionVisible
              ? "opacity-100 transform translate-y-0"
              : "opacity-0 transform translate-y-8"
          }`}
          style={{ transform: `translateY(${titleOffset * 0.1}px)` }}
        >
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            How We Partner With You On Your Health Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            We stay committed to help you discover the best way to a healthier
            YOU through preventive and corrective treatment tailored to your
            unique needs.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {/* Central Circle with Services Around */}
        <div className="relative">
          {/* Central Circle with Reveal Animation */}
          <div
            ref={centralRef}
            className={`flex justify-center mb-16 transition-all duration-1000 ease-out delay-300 ${
              centralVisible
                ? "opacity-100 transform translate-y-0 scale-100"
                : "opacity-0 transform translate-y-8 scale-95"
            }`}
          >
            <div className="relative">
              <div
                className="w-80 h-80 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 rounded-full flex flex-col items-center justify-center shadow-2xl border-4 border-white"
                style={{ transform: `translateY(${titleOffset * 0.05}px)` }}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                    Holistic Health
                  </h3>
                  <p className="text-lg text-gray-600 mb-2">
                    Transforming Lives
                  </p>
                  <div className="text-sm text-gray-500 font-medium">
                    Complete Wellness Approach
                  </div>
                </div>
              </div>

              {/* Decorative rings with Parallax */}
              <div
                className="absolute inset-0 w-80 h-80 rounded-full border-2 border-purple-200 animate-pulse"
                style={{ transform: `translateY(${titleOffset * 0.03}px)` }}
              ></div>
              <div
                className="absolute -inset-4 w-88 h-88 rounded-full border border-pink-100"
                style={{ transform: `translateY(${titleOffset * 0.02}px)` }}
              ></div>
            </div>
          </div>

          {/* Service Cards Grid with Staggered Reveal Animations */}
          <div
            ref={cardsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`relative group p-8 rounded-3xl bg-gradient-to-br ${service.bgColor} shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-white/50 ${
                    cardsVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{
                    transitionDelay: `${600 + index * 100}ms`,
                    transform: cardsVisible
                      ? `translateY(${titleOffset * 0.05}px)`
                      : "translateY(32px)",
                  }}
                >
                  <div className="text-center">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-800 mb-3">
                      {service.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Decorative gradient border */}
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  ></div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA with Reveal Animation */}
          <div
            ref={ctaRef}
            className={`text-center mt-16 transition-all duration-1000 ease-out ${
              ctaVisible
                ? "opacity-100 transform translate-y-0"
                : "opacity-0 transform translate-y-8"
            }`}
          >
            <div
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100/50 max-w-4xl mx-auto"
              style={{ transform: `translateY(${titleOffset * 0.03}px)` }}
            >
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Preventive & Restorative Health
              </h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                We partner with you on a collaborative health journey to address
                root causes and find either preventive or corrective treatment
                unique to your health challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <a
                  href="/get-in-touch"
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium shadow-xl"
                >
                  Start Your Health Journey
                </a>
                <a
                  href="/programs"
                  className="px-8 py-4 border-2 border-purple-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-purple-300 hover:bg-white/90 transition-all font-medium shadow-lg"
                >
                  Explore Programs
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
