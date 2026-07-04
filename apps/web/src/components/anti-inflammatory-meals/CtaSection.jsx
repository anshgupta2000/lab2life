export function CtaSection() {
  return (
    <div className="bg-gradient-to-r from-green-400 to-teal-400 rounded-3xl p-12 text-center shadow-xl">
      <h3 className="text-3xl font-bold text-white mb-4">
        Ready to Reduce Inflammation Naturally?
      </h3>
      <p className="text-green-100 mb-8 text-lg max-w-2xl mx-auto">
        These traditional Indian recipes use time-tested ingredients to help
        your body heal naturally. Start your anti-inflammatory journey today!
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/get-in-touch"
          className="bg-white text-green-600 px-8 py-4 rounded-full font-medium hover:bg-green-50 transition-colors shadow-lg"
        >
          Get Nutrition Consultation
        </a>
        <a
          href="/programs"
          className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-green-600 transition-colors"
        >
          Explore Wellness Programs
        </a>
      </div>
    </div>
  );
}
