export default function CtaSection() {
  return (
    <div className="bg-gradient-to-r from-orange-400 to-yellow-400 rounded-3xl p-12 text-center shadow-xl">
      <h3 className="text-3xl font-bold text-white mb-4">
        Ready to Transform Your Health?
      </h3>
      <p className="text-orange-100 mb-8 text-lg max-w-2xl mx-auto">
        These 30 recipes are just the beginning. Discover personalized
        nutrition plans and comprehensive health programs designed
        specifically for you.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/get-in-touch"
          className="bg-white text-orange-600 px-8 py-4 rounded-full font-medium hover:bg-orange-50 transition-colors shadow-lg"
        >
          Book a Consultation
        </a>
        <a
          href="/programs"
          className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-orange-600 transition-colors"
        >
          View Our Programs
        </a>
      </div>
    </div>
  );
}
