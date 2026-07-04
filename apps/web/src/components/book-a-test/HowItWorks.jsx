import { ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    { number: 1, title: "Book Your Test", description: "Choose your panel and schedule collection" },
    { number: 2, title: "Sample Collection", description: "At home or nearby lab - your choice" },
    { number: 3, title: "Report Analysis", description: "Expert interpretation & lifestyle recommendations" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600">Simple steps to transform your health</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          {steps.map((step, index) => (
            <>
              <div className="text-center" key={step.number}>
                <div className="bg-[#28a745] rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
                  {step.number}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:flex justify-center">
                  <ArrowRight className="h-6 w-6 text-gray-400" />
                </div>
              )}
            </>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gray-50 rounded-2xl p-8 inline-block">
            <h4 className="font-semibold text-gray-900 mb-2">
              Final Step: Personalized Healing Plan
            </h4>
            <p className="text-gray-600">
              Transform your lab insights into actionable lifestyle changes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
