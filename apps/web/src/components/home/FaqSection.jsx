import { useState } from "react";
import { Plus, Minus, MessageCircleQuestion } from "lucide-react";

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "What makes Lab2Life different from other health programs?",
      answer: "Lab2Life bridges the gap between lab results and lifestyle medicine. Our board-certified physicians combine advanced laboratory analysis with evidence-based lifestyle interventions, ensuring your health transformation is both scientific and sustainable. Unlike generic programs, we personalize every recommendation based on your unique lab markers and health profile."
    },
    {
      id: 2,
      question: "How quickly can I expect to see results?",
      answer: "While individual results vary, most clients see initial improvements within 2-4 weeks, with significant changes in lab markers typically occurring within 8-12 weeks. For example, blood sugar levels often improve within days of implementing our protocols, while cholesterol changes may take 6-8 weeks to show in lab tests."
    },
    {
      id: 3,
      question: "Do I need to have existing health issues to benefit from your programs?",
      answer: "Not at all! Our programs work for both prevention and reversal. Many clients join us while perfectly healthy to optimize their markers and prevent future issues. Others come with existing conditions like diabetes, high cholesterol, or digestive issues. We have specific tracks for both scenarios."
    },
    {
      id: 4,
      question: "What kind of lab tests do I need?",
      answer: "We can work with standard lab panels like CBC, lipid profile, HbA1c, and basic metabolic panels. For comprehensive programs, we may recommend additional tests like inflammatory markers, nutrient levels, or hormone panels. We can also analyze existing reports if you have recent ones."
    },
    {
      id: 5,
      question: "Can I follow the program if I'm on medications?",
      answer: "Absolutely! Our programs complement medical treatment and often help optimize medication effectiveness. We work alongside your physician and never recommend stopping medications. Many clients find their doctors can reduce medications as their health improves, but this is always done under medical supervision."
    },
    {
      id: 6,
      question: "Is the program suitable for vegetarians and vegans?",
      answer: "Yes! Dr. Shaifali follows a plant-based lifestyle herself and is expert in plant-based nutrition. All our meal plans can be customized for vegetarian, vegan, or other dietary preferences while ensuring optimal nutrition and health outcomes."
    },
    {
      id: 7,
      question: "How much time commitment is required?",
      answer: "Our programs are designed for busy lifestyles. Expect 30-45 minutes daily for meal prep and exercise, plus weekly check-ins with our team. The lifestyle changes integrate into your routine rather than requiring separate time blocks."
    },
    {
      id: 8,
      question: "Do you provide ongoing support?",
      answer: "Yes! All programs include regular consultations with Dr. Shaifali or Dr. Sumit, progress tracking, and access to our support team. You're never alone in your health journey - we provide guidance, accountability, and adjustments as needed."
    }
  ];

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50/30 via-cyan-50/30 to-teal-50/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-cyan-100 border border-blue-200/50 text-blue-700 rounded-full text-base font-medium shadow-sm mb-6">
            <MessageCircleQuestion className="h-5 w-5 mr-2" />
            Frequently Asked Questions
          </div>
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Your Questions,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 font-medium">
              Answered
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about starting your health transformation journey with Lab2Life
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-blue-100/50">
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="border border-gray-200/50 rounded-2xl overflow-hidden hover:shadow-md transition-all"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between bg-gradient-to-r from-blue-50/50 to-cyan-50/50 hover:from-blue-50 hover:to-cyan-50 transition-all"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0">
                    {openFaq === faq.id ? (
                      <Minus className="h-6 w-6 text-teal-600" />
                    ) : (
                      <Plus className="h-6 w-6 text-teal-600" />
                    )}
                  </div>
                </button>
                
                {openFaq === faq.id && (
                  <div className="px-6 py-6 bg-white/60 backdrop-blur-sm">
                    <p className="text-gray-700 leading-relaxed text-base">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl border border-teal-200/50 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team is here to help you understand how Lab2Life can transform your health
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-in-touch"
                className="px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium shadow-lg"
              >
                Book Free Consultation
              </a>
              <a
                href="tel:+919687603795"
                className="px-8 py-3 border-2 border-teal-300 text-teal-700 rounded-full hover:bg-teal-50 transition-all font-medium"
              >
                Call +91 9687603795
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}