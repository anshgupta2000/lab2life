import { useState } from "react";
import {
  consultationPackages,
  consultationFeatures,
  consultationProcess,
} from "@/data/consultationPackages";
import ConsultationPackageCard from "./ConsultationPackageCard";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function ConsultationPackages({
  caseId,
  onPackageSelect,
  showHeader = true,
}) {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePackageSelect = async (pkg) => {
    setSelectedPackage(pkg.id);
    setIsLoading(true);

    try {
      // Handle free consultation differently
      if (pkg.isFree) {
        // For free consultation, redirect directly to success page or schedule
        window.location.href = `/consultations/success?package=${pkg.id}&case_id=${caseId}&free=true`;
        return;
      }

      // For paid consultations, proceed to payment
      if (onPackageSelect) {
        await onPackageSelect(pkg, caseId);
      }
    } catch (error) {
      console.error("Error selecting package:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {showHeader && (
        <>
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Choose Your{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Health Journey
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Your lab reports have been uploaded successfully. Choose how you'd
              like to proceed - from free blood report analysis to complete
              transformation programs.
            </p>

            {caseId && (
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-green-800">
                <CheckCircle size={20} />
                <span className="font-medium">Case ID: {caseId}</span>
              </div>
            )}
          </div>

          {/* How It Works */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {consultationProcess.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                        <IconComponent size={24} className="text-purple-600" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {step.step}
                      </div>
                      {index < consultationProcess.length - 1 && (
                        <ArrowRight
                          size={20}
                          className="text-gray-400 absolute top-1/2 -right-8 transform -translate-y-1/2 hidden md:block"
                        />
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Consultation Packages */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Select Your Health Journey
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {consultationPackages.map((pkg) => (
            <ConsultationPackageCard
              key={pkg.id}
              package={pkg}
              onSelect={handlePackageSelect}
              isLoading={isLoading}
              selectedPackage={selectedPackage}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 rounded-2xl p-8 mb-16">
        <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
          Why Choose Lab2Life?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {consultationFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <IconComponent size={24} className="text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="text-center bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Trusted by 8,000+ Health Seekers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div>
            <div className="text-2xl font-bold text-purple-600 mb-2">95%</div>
            <p className="text-sm text-gray-600">Client satisfaction rate</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600 mb-2">
              24-48hrs
            </div>
            <p className="text-sm text-gray-600">Average response time</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600 mb-2">1000+</div>
            <p className="text-sm text-gray-600">
              Lab reports analyzed monthly
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
