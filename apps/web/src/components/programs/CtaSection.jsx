export default function CtaSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 via-teal-900 to-cyan-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <h2 className="text-4xl font-light mb-6">
          Ready to Transform Your Health?
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Start your journey to optimal health with our evidence-based programs
          designed by board-certified lifestyle medicine physicians.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="/get-in-touch"
            className="px-10 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
          >
            Book Consultation
          </a>
          <a
            href="/downloads/comprehensive-program-guide"
            className="px-10 py-4 border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white rounded-full hover:border-white/50 hover:bg-white/20 transition-all font-medium text-lg"
          >
            Download Program Guide
          </a>
        </div>
      </div>
    </section>
  );
}
