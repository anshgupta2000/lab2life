import { features } from "@/data/nourishing-soup-recipes";

export default function FeaturesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
      {features.map((feature, index) => (
        <div
          key={index}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
        >
          <div
            className={`inline-flex items-center justify-center ${feature.bg} rounded-full p-3 mb-4`}
          >
            <feature.icon className={`h-6 w-6 ${feature.color}`} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            {feature.title}
          </h3>
          <p className="text-gray-600">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
