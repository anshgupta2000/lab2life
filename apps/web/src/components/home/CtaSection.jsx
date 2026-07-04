import { Phone } from "lucide-react";

export default function CtaSection() {
  return (
    <section
      className="py-20 bg-gradient-to-r from-gray-900 via-teal-900 to-green-900 text-white relative overflow-hidden"
      data-section="cta"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-r from-teal-500/20 to-green-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <h2 className="text-4xl font-light mb-6">
          Ready to Transform Your Health?
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Start with our comprehensive health assessment or book a consultation
          with our board-certified lifestyle medicine physicians.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <a
            href="/assessments/metabolic-health"
            className="px-8 py-4 bg-[#2E7D32] text-white rounded-full hover:bg-[#00796B] transition-all hover:scale-105 font-medium text-lg shadow-xl"
          >
            Take Health Assessment
          </a>
          <a
            href="/get-in-touch"
            className="px-8 py-4 border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white rounded-full hover:border-white/50 hover:bg-white/20 transition-all font-medium text-lg"
          >
            Book Consultation
          </a>
        </div>

        <div className="text-center text-gray-400">
          <div className="flex items-center justify-center gap-4 mb-4 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10">
            <Phone className="h-4 w-4" />
            <span className="font-medium">9687603795</span>
          </div>
          <div className="space-y-1 text-sm">
            <p>
              <strong>Consults:</strong> contact@lab2.life
            </p>
            <p>
              <strong>Programs:</strong> contact@lab2.life
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
