import { Quote } from "lucide-react";
import { useParallax, useRevealOnScroll } from "../../hooks/useParallax";

export default function SocialProofSection() {
  // Parallax and reveal effects
  const { elementRef: sectionRef, isVisible: sectionVisible } =
    useRevealOnScroll(0.1);
  const { elementRef: titleRef, offset: titleOffset } = useParallax(0.3);
  const { elementRef: testimonialsRef, isVisible: testimonialsVisible } =
    useRevealOnScroll(0.2);
  const { elementRef: statsRef, isVisible: statsVisible } =
    useRevealOnScroll(0.3);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-r from-purple-50/50 to-pink-50/50 backdrop-blur-sm relative overflow-hidden"
      data-section="testimonials"
    >
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30"
          style={{
            transform: `translateY(${titleOffset * 0.4}px) translateX(${titleOffset * -0.1}px)`,
          }}
        />
        <div
          className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full blur-3xl opacity-40"
          style={{
            transform: `translateY(${titleOffset * -0.3}px) translateX(${titleOffset * 0.1}px)`,
          }}
        />
        <div
          className="absolute top-1/3 left-1/4 w-48 h-48 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-2xl opacity-25"
          style={{
            transform: `translateY(${titleOffset * 0.5}px) rotate(${titleOffset * 0.1}deg)`,
          }}
        />
      </div>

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
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Real Results from Real Patients
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how our patients transformed their health through evidence-based
            lifestyle medicine
          </p>
        </div>

        <div
          ref={testimonialsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <div
            className={`bg-gradient-to-br from-amber-50 to-yellow-50 backdrop-blur-sm rounded-3xl p-8 text-center shadow-lg border border-amber-100/50 transition-all duration-1000 ease-out hover:scale-105 hover:shadow-xl ${
              testimonialsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{
              transitionDelay: "0ms",
              transform: testimonialsVisible
                ? `translateY(${titleOffset * 0.05}px)`
                : "translateY(32px)",
            }}
          >
            <Quote className="h-8 w-8 text-amber-500 mx-auto mb-4" />
            <p className="text-gray-700 mb-6 leading-relaxed">
              "Best plan I have ever followed. Great great help from you,
              Shaifali. Feel truly blessed. Lost 6 kgs in 4 weeks, HbA1c gone
              down to 6.8 gms% in 6 weeks. Urticarial rashes disappeared. Thank
              you so much dear."
            </p>
            <div className="font-medium text-gray-900">Reena Parekh</div>
            <div className="text-amber-600 text-sm">Ahmedabad</div>
          </div>

          <div
            className={`bg-gradient-to-br from-blue-50 to-purple-50 backdrop-blur-sm rounded-3xl p-8 text-center shadow-lg border border-blue-100/50 transition-all duration-1000 ease-out hover:scale-105 hover:shadow-xl ${
              testimonialsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{
              transitionDelay: "150ms",
              transform: testimonialsVisible
                ? `translateY(${titleOffset * 0.05}px)`
                : "translateY(32px)",
            }}
          >
            <Quote className="h-8 w-8 text-purple-500 mx-auto mb-4" />
            <p className="text-gray-700 mb-6 leading-relaxed">
              "I struggled with severe bloating, burping, and acidity that made
              eating uncomfortable. With Dr. Shaifali's guidance on diet, stress
              management, and exercise, I saw improvements within days. Within a
              week, my digestive issues settled completely. Truly remarkable
              results!"
            </p>
            <div className="font-medium text-gray-900">Sangita A.</div>
            <div className="text-purple-600 text-sm">Ahmedabad</div>
            <div className="text-purple-600 text-sm">
              Digestive Health Transformation
            </div>
          </div>

          <div
            className={`bg-gradient-to-br from-pink-50 to-orange-50 backdrop-blur-sm rounded-3xl p-8 text-center shadow-lg border border-pink-100/50 transition-all duration-1000 ease-out hover:scale-105 hover:shadow-xl ${
              testimonialsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 transform translate-y-8"
            }`}
            style={{
              transitionDelay: "300ms",
              transform: testimonialsVisible
                ? `translateY(${titleOffset * 0.05}px)`
                : "translateY(32px)",
            }}
          >
            <Quote className="h-8 w-8 text-pink-500 mx-auto mb-4" />
            <p className="text-gray-700 mb-6 leading-relaxed">
              "I was on so many anti-hypertensives medications and statins with
              high anxiety levels and cholesterol levels. My medications have
              gone down tremendously ( including anti hypertensives and statins)
              down after physician confirmation. Finally found an approach that
              focuses on root causes, not just symptoms. Thank you so much !!!"
            </p>
            <div className="font-medium text-gray-900">Rajoo Goel</div>
            <div className="text-pink-600 text-sm">Noida</div>
            <div className="text-pink-600 text-sm">
              Heart Health Transformation
            </div>
          </div>

          <div
            className={`bg-gradient-to-br from-green-50 to-teal-50 backdrop-blur-sm rounded-3xl p-8 text-center shadow-lg border border-green-100/50 transition-all duration-1000 ease-out hover:scale-105 hover:shadow-xl ${
              testimonialsVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{
              transitionDelay: "450ms",
              transform: testimonialsVisible
                ? `translateY(${titleOffset * 0.05}px)`
                : "translateY(32px)",
            }}
          >
            <Quote className="h-8 w-8 text-green-500 mx-auto mb-4" />
            <p className="text-gray-700 mb-6 leading-relaxed">
              "Dr Shaifali helped me journey from high blood sugar to normal by
              helping me make sense of what my physiology was saying to me, and
              thereby improving my lifestyle choices. Using her advice, I was
              able to reduce my blood sugar and eventually when he advised to
              stop taking metformin. My doctor said 'I knew that it's
              theoretically possible, but I have never seen it happen. And you
              managed it within such a short time.' My blood sugar is stable now
              for almost a year. The key is knowledge, exercise and appropriate
              diet changes."
            </p>
            <div className="font-medium text-gray-900">
              Sukhad Keshkamat, PhD
            </div>
            <div className="text-green-600 text-sm">Netherlands</div>
            <div className="text-green-600 text-sm">Diabetes Control</div>
          </div>
        </div>
      </div>
    </section>
  );
}
