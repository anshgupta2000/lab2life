"use client";

export default function ContactSection() {
  return (
    <section className="bg-gradient-to-r from-indigo-50 to-purple-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-indigo-200/50 text-center no-print">
      <h2 className="text-3xl font-light text-gray-900 mb-6">
        Optimize Your Sleep with Lab2Life
      </h2>
      <p className="text-gray-700 mb-8 text-lg max-w-3xl mx-auto">
        Sleep optimization is a key component of Lab2Life's holistic
        health approach. Our experts can help you identify
        sleep-disrupting factors in your lab values and create a
        personalized sleep optimization plan.
      </p>
      <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl max-w-md mx-auto mb-8">
        <div className="space-y-2 text-gray-700">
          <p>
            <strong>Email:</strong> consults@lab2life.com
          </p>
          <p>
            <strong>Phone:</strong> 1800 102 0253
          </p>
          <p>
            <strong>Website:</strong> lab2life.com
          </p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/get-in-touch"
          className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full hover:from-indigo-600 hover:to-purple-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
        >
          Get Sleep Consultation
        </a>
        <a
          href="/book-a-test"
          className="px-8 py-4 border-2 border-indigo-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-indigo-300 hover:bg-white/90 transition-all font-medium text-lg shadow-lg"
        >
          Book Lab Test
        </a>
      </div>
    </section>
  );
}
