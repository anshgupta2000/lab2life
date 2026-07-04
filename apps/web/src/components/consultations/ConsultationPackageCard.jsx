import { Check, Star, Clock, Video, FileText } from "lucide-react";
import LoadingButton from "@/components/LoadingButton";

export default function ConsultationPackageCard({
  package: pkg,
  onSelect,
  isLoading,
  selectedPackage,
}) {
  const IconComponent = pkg.icon;
  const isSelected = selectedPackage === pkg.id;

  return (
    <div
      className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
        isSelected
          ? "border-purple-400 scale-105"
          : "border-gray-100 hover:border-purple-200"
      } ${pkg.popular ? "ring-2 ring-purple-200" : ""}`}
    >
      {/* Popular Badge */}
      {pkg.badge && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span
            className={`px-4 py-1 rounded-full text-sm font-semibold shadow-lg ${
              pkg.isFree
                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                : "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
            }`}
          >
            {pkg.badge}
          </span>
        </div>
      )}

      <div className={`p-6 bg-gradient-to-br ${pkg.gradient} rounded-t-2xl`}>
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl bg-white shadow-sm ${pkg.iconColor}`}>
            <IconComponent size={24} />
          </div>
          {pkg.savings && (
            <div
              className={`px-2 py-1 rounded-full text-xs font-semibold ${
                pkg.isFree ? "bg-green-500 text-white" : "bg-red-500 text-white"
              }`}
            >
              {pkg.isFree ? "FREE" : `Save ₹${pkg.savings}`}
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
        <p className="text-gray-700 text-sm mb-4">{pkg.description}</p>

        <div className="flex items-baseline gap-2 mb-4">
          {pkg.isFree ? (
            <span className="text-3xl font-bold text-green-600">FREE</span>
          ) : (
            <span className="text-3xl font-bold text-gray-900">
              ₹{pkg.price.toLocaleString()}
            </span>
          )}
          {pkg.originalPrice && (
            <span className="text-lg text-gray-500 line-through">
              ₹{pkg.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{pkg.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Video size={16} />
            <span>{pkg.deliveryTime}</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3 mb-6">
          {pkg.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check size={16} className="text-green-500 mt-1 flex-shrink-0" />
              <span className="text-sm text-gray-700">{feature}</span>
            </div>
          ))}
        </div>

        {/* Show program list for targeted solutions */}
        {pkg.programs && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-2">Available Programs:</p>
            <div className="space-y-1">
              {pkg.programs.slice(0, 3).map((program, index) => (
                <p key={index} className="text-xs text-gray-700">
                  • {program}
                </p>
              ))}
              {pkg.programs.length > 3 && (
                <p className="text-xs text-gray-500">
                  + {pkg.programs.length - 3} more programs
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 mb-1">Best for:</p>
          <p className="text-sm font-medium text-gray-800">{pkg.bestFor}</p>
        </div>

        <div className="mb-6">
          <p className="text-xs text-gray-500 mb-1">Delivery method:</p>
          <p className="text-sm text-gray-700">{pkg.delivery}</p>
        </div>

        <LoadingButton
          onClick={() => onSelect(pkg)}
          loading={isLoading && isSelected}
          className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
            isSelected
              ? "bg-purple-600 text-white shadow-lg transform scale-105"
              : pkg.isFree
                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 shadow-lg hover:shadow-xl"
                : pkg.popular
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl"
                  : "bg-gray-900 text-white hover:bg-gray-800 shadow-md hover:shadow-lg"
          }`}
        >
          {isSelected
            ? "Selected"
            : pkg.isFree
              ? "Get Free Analysis"
              : "Choose Package"}
        </LoadingButton>
      </div>
    </div>
  );
}
