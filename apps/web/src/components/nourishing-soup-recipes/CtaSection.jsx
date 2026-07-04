export default function CtaSection() {
  return (
    <div className="bg-gradient-to-r from-amber-400 to-orange-400 rounded-3xl p-12 text-center shadow-xl">
      <h3 className="text-3xl font-bold text-white mb-4">
        Ready to Start Your Healing Journey?
      </h3>
      <p className="text-amber-100 mb-8 text-lg max-w-2xl mx-auto">
        Transform your kitchen into a healing sanctuary with these nourishing,
        plant-based soup recipes that comfort both body and soul.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/get-in-touch"
          className="bg-white text-amber-600 px-8 py-4 rounded-full font-medium hover:bg-amber-50 transition-colors shadow-lg"
        >
          Book a Consultation
        </a>
        <a
          href="/programs"
          className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-amber-600 transition-colors"
        >
          View Our Programs
        </a>
      </div>
    </div>
  );
}
