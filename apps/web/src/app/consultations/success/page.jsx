"use client";

import { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  consultationPackages,
  upsellPrograms,
} from "@/data/consultationPackages";
import { programs } from "@/data/programsData";
import {
  CheckCircle,
  Calendar,
  MessageCircle,
  Phone,
  ArrowRight,
  Star,
  Gift,
} from "lucide-react";

export default function ConsultationSuccessPage() {
  const [packageDetails, setPackageDetails] = useState(null);
  const [searchParams, setSearchParams] = useState({});
  const [isFree, setIsFree] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const params = {
      package: urlParams.get("package"),
      case_id: urlParams.get("case_id"),
      free: urlParams.get("free") === "true",
    };
    setSearchParams(params);
    setIsFree(params.free);

    if (params.package) {
      const pkg = consultationPackages.find((p) => p.id === params.package);
      setPackageDetails(pkg);
    }
  }, []);

  const recommendedPrograms = programs
    .filter((program) => program.tier === 3 || program.isFlagship)
    .slice(0, 4);

  if (!packageDetails || !searchParams.case_id) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
        <Header />
        <main className="pt-20">
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Invalid Request
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Unable to find consultation details.
            </p>
            <a
              href="/consultations"
              className="inline-block bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
            >
              Back to Consultations
            </a>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      <Header />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Success Header */}
          <div className="text-center mb-12">
            <div
              className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
                isFree ? "bg-green-100" : "bg-blue-100"
              }`}
            >
              {isFree ? (
                <Gift size={40} className="text-green-600" />
              ) : (
                <CheckCircle size={40} className="text-blue-600" />
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {isFree ? "Free Analysis Booked!" : "Payment Successful!"}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
              {isFree
                ? "Your free blood report analysis has been scheduled. Our medical team will analyze your lab reports and contact you within 24-48 hours."
                : "Your consultation package has been booked successfully. Our medical team will analyze your lab reports and contact you within 24-48 hours."}
            </p>

            <div
              className={`inline-flex items-center gap-2 border rounded-lg px-6 py-3 ${
                isFree
                  ? "bg-green-50 border-green-200 text-green-800"
                  : "bg-blue-50 border-blue-200 text-blue-800"
              }`}
            >
              <span className="font-medium">
                Case ID: {searchParams.case_id}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Package Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isFree ? "Your Free Analysis" : "Your Package"}
              </h2>

              <div
                className={`p-6 bg-gradient-to-br ${packageDetails.gradient} rounded-xl mb-6`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`p-3 rounded-xl bg-white shadow-sm ${packageDetails.iconColor}`}
                  >
                    <packageDetails.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {packageDetails.title}
                    </h3>
                    <p className="text-gray-700">
                      {packageDetails.description}
                    </p>
                  </div>
                </div>

                <div className="text-2xl font-bold text-gray-900 mb-4">
                  {isFree ? (
                    <span className="text-green-600">FREE</span>
                  ) : (
                    `₹${packageDetails.price.toLocaleString()}`
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>Duration: {packageDetails.duration}</div>
                  <div>Response: {packageDetails.deliveryTime}</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">
                  What's included:
                </h4>
                {packageDetails.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle
                      size={16}
                      className="text-green-500 mt-1 flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                What Happens Next?
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Lab Report Analysis
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Our medical experts will thoroughly analyze your uploaded
                      lab reports within 24-48 hours.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Consultation Scheduling
                    </h3>
                    <p className="text-gray-600 text-sm">
                      We'll contact you to schedule your consultation call at a
                      convenient time.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {isFree
                        ? "Free Analysis & Recommendations"
                        : "Detailed Consultation"}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Get your personalized analysis, recommendations, and
                      action plan.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {isFree ? "Program Recommendations" : "Ongoing Support"}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {isFree
                        ? "Based on your analysis, we'll recommend transformation programs if needed."
                        : "Continue with email support and optional program recommendations."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Contact Information
                </h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Phone size={16} />
                    <span>+91-9687603795</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageCircle size={16} />
                    <span>contact@lab2.life</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Program Recommendations */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Ready for Transformation?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {isFree
                  ? "After your free analysis, you might want to explore our comprehensive transformation programs for lasting health improvements."
                  : "Based on your consultation, we may recommend one of our comprehensive transformation programs for lasting health improvements."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedPrograms.map((program) => {
                const IconComponent = program.icon;
                return (
                  <div key={program.title} className="group">
                    <a
                      href={program.link}
                      className="block bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group-hover:scale-105"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 ${program.iconColor}`}
                      >
                        <IconComponent size={24} />
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2">
                        {program.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {program.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-teal-600">
                          {program.price}
                        </span>
                        <ArrowRight
                          size={16}
                          className="text-gray-400 group-hover:text-teal-600 transition-colors"
                        />
                      </div>
                      {program.isFlagship && (
                        <div className="mt-2 inline-flex items-center gap-1 bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-800 px-2 py-1 rounded-full text-xs font-medium">
                          <Star size={12} />
                          Flagship
                        </div>
                      )}
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="text-center mt-8">
              <a
                href="/programs"
                className="inline-block bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-teal-700 hover:to-cyan-700 transition-colors shadow-lg hover:shadow-xl"
              >
                View All Programs
              </a>
            </div>
          </div>

          {/* Download Resources */}
          <div className="text-center bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              While You Wait...
            </h3>
            <p className="text-gray-600 mb-6">
              Download these free resources to start your health journey today
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/downloads/quick-start-guide"
                className="bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors shadow-md"
              >
                Quick Start Guide
              </a>
              <a
                href="/downloads/blood-work-guide"
                className="bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors shadow-md"
              >
                Blood Work Guide
              </a>
              <a
                href="/downloads/anti-inflammatory-meals"
                className="bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors shadow-md"
              >
                Anti-Inflammatory Meals
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
