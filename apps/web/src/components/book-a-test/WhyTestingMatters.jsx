import { TestTube, Activity, Heart, Brain } from "lucide-react";

export default function WhyTestingMatters() {
  const items = [
    {
      icon: TestTube,
      title: "Understand Root Causes",
      description: "Identify underlying health issues before they become symptoms",
    },
    {
      icon: Activity,
      title: "Track Progress",
      description: "Monitor improvements in health markers, not just symptoms",
    },
    {
      icon: Heart,
      title: "Align Labs with Lifestyle",
      description: "Connect your lab values to meaningful lifestyle changes",
    },
    {
      icon: Brain,
      title: "Begin Personalized Plan",
      description: "Get recommendations tailored to your unique health profile",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4">
            Why Testing Matters
          </h2>
          <p className="text-xl text-gray-600">
            Don't guess. Test & transform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <div key={index} className="text-center">
              <div className="bg-[#28a745] rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <item.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
