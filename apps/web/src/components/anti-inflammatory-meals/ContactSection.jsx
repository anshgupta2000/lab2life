export default function ContactSection() {
  return (
    <section className="bg-gradient-to-r from-green-50 to-teal-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-green-200/50 text-center">
      <h2 className="text-3xl font-light text-gray-900 mb-6">
        Need Personalized Nutrition Guidance?
      </h2>
      <p className="text-gray-700 mb-8 text-lg max-w-3xl mx-auto">
        Ready to create a personalized anti-inflammatory eating plan based on
        your unique health markers? Lab2Life's nutrition experts can help you
        optimize your diet for maximum health benefits.
      </p>
      <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl max-w-md mx-auto mb-8">
        <div className="space-y-2 text-gray-700">
          <p>
            <strong>Email:</strong> consults@lab2life.com
          </p>
          <p>
            <strong>Phone:</strong> +91 9687603795
          </p>
          <p>
            <strong>Website:</strong> lab2life.com
          </p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/get-in-touch"
          className="px-8 py-4 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full hover:from-green-600 hover:to-teal-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
        >
          Get Nutrition Consultation
        </a>
        <a
          href="/book-a-test"
          className="px-8 py-4 border-2 border-green-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-green-300 hover:bg-white/90 transition-all font-medium text-lg shadow-lg"
        >
          Book Lab Test
        </a>
      </div>
    </section>
  );
}
