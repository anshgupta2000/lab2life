"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { 
  CreditCard, 
  TestTube2, 
  MessageCircle, 
  Shield, 
  ArrowRight,
  Clock,
  Star,
  CheckCircle,
  IndianRupee
} from "lucide-react";

export default function PayNowPage() {
  const [selectedOption, setSelectedOption] = useState(null);

  const paymentOptions = [
    {
      id: "test-packages",
      title: "Lab Test Packages",
      description: "Comprehensive health testing with expert analysis",
      icon: TestTube2,
      color: "from-blue-500 to-blue-600",
      borderColor: "border-blue-200",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      packages: [
        {
          name: "Basic Health Panel",
          price: 2999,
          originalPrice: 4500,
          tests: "Complete Blood Count, Lipid Profile, Liver Function, Kidney Function",
          duration: "12 hours fasting required",
          popular: false
        },
        {
          name: "Comprehensive Wellness Panel",
          price: 5999,
          originalPrice: 8500,
          tests: "Basic Panel + Thyroid, Diabetes, Vitamin D, B12, Iron Studies",
          duration: "12 hours fasting required",
          popular: true
        },
        {
          name: "Advanced Metabolic Panel",
          price: 8999,
          originalPrice: 12000,
          tests: "Comprehensive Panel + HbA1c, Insulin, Hormones, Inflammatory Markers",
          duration: "12 hours fasting required",
          popular: false
        },
        {
          name: "Complete Health Assessment",
          price: 12999,
          originalPrice: 18000,
          tests: "All tests + Cardiac markers, Tumor markers, Advanced metabolic profile",
          duration: "12 hours fasting required",
          popular: false
        }
      ]
    },
    {
      id: "consultations",
      title: "Expert Consultations",
      description: "1-on-1 sessions with Dr. Shaifali & Dr. Sumit",
      icon: MessageCircle,
      color: "from-purple-500 to-purple-600",
      borderColor: "border-purple-200",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
      packages: [
        {
          name: "Quick Consultation",
          price: 1999,
          originalPrice: 2500,
          tests: "30-minute session, Basic health review, Lifestyle recommendations",
          duration: "30 minutes",
          popular: false
        },
        {
          name: "Comprehensive Consultation",
          price: 3999,
          originalPrice: 5000,
          tests: "60-minute session, Detailed health analysis, Personalized plan, Follow-up support",
          duration: "60 minutes",
          popular: true
        },
        {
          name: "Premium Health Coaching",
          price: 7999,
          originalPrice: 10000,
          tests: "90-minute session, Complete wellness plan, 3 follow-ups, Lab interpretation",
          duration: "90 minutes + follow-ups",
          popular: false
        }
      ]
    }
  ];

  const handleBookNow = (optionId, packageName, price) => {
    if (optionId === "test-packages") {
      // Redirect to test booking with pre-selected package
      window.location.href = `/book-a-test?package=${encodeURIComponent(packageName)}&amount=${price}`;
    } else if (optionId === "consultations") {
      // Generate case ID and redirect to consultation
      const caseId = `CONS_${Date.now()}_${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      window.location.href = `/consultations/payment?package=${encodeURIComponent(packageName.toLowerCase().replace(/\s+/g, '-'))}&case_id=${caseId}&amount=${price}&title=${encodeURIComponent(packageName)}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-purple-50">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Choose Your Health Investment
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Select from our comprehensive health packages or book a personalized consultation. 
              All payments are secure and include expert analysis.
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Expert Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-green-500" />
                <span>Quick Results</span>
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {paymentOptions.map((option) => (
              <div
                key={option.id}
                className={`bg-white rounded-2xl shadow-lg border-2 ${
                  selectedOption === option.id ? option.borderColor : "border-gray-100"
                } overflow-hidden transition-all duration-300 hover:shadow-xl`}
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${option.color} p-6 text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-xl">
                      <option.icon className="h-8 w-8" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{option.title}</h2>
                      <p className="text-white/90">{option.description}</p>
                    </div>
                  </div>
                </div>

                {/* Packages */}
                <div className="p-6">
                  <div className="space-y-4">
                    {option.packages.map((pkg, index) => (
                      <div
                        key={index}
                        className={`relative p-6 rounded-xl border-2 transition-all duration-300 hover:shadow-md ${
                          pkg.popular 
                            ? `${option.borderColor} ${option.bgColor}` 
                            : "border-gray-100 hover:border-gray-200"
                        }`}
                      >
                        {pkg.popular && (
                          <div className={`absolute -top-3 left-6 px-3 py-1 bg-gradient-to-r ${option.color} text-white text-sm font-semibold rounded-full flex items-center gap-1`}>
                            <Star className="h-3 w-3" />
                            Most Popular
                          </div>
                        )}

                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              {pkg.name}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                              <Clock className="h-4 w-4" />
                              <span>{pkg.duration}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2 mb-1">
                              <IndianRupee className="h-5 w-5 text-green-600" />
                              <span className="text-2xl font-bold text-green-600">
                                {pkg.price.toLocaleString()}
                              </span>
                            </div>
                            {pkg.originalPrice && (
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <span className="line-through">₹{pkg.originalPrice.toLocaleString()}</span>
                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                                  Save ₹{(pkg.originalPrice - pkg.price).toLocaleString()}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                          {pkg.tests}
                        </p>

                        <button
                          onClick={() => handleBookNow(option.id, pkg.name, pkg.price)}
                          className={`w-full bg-gradient-to-r ${option.color} text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group`}
                        >
                          <CreditCard className="h-4 w-4" />
                          Pay ₹{pkg.price.toLocaleString()} Now
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Payment Security */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Secure & Trusted Payment
              </h2>
              <p className="text-gray-600">
                Your payment information is encrypted and secure. We use industry-standard security measures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">SSL Encrypted</h3>
                <p className="text-sm text-gray-600">
                  All data transmitted is encrypted using 256-bit SSL encryption
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Razorpay Secured</h3>
                <p className="text-sm text-gray-600">
                  Powered by Razorpay's secure payment gateway
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Instant Confirmation</h3>
                <p className="text-sm text-gray-600">
                  Get immediate booking confirmation and receipt
                </p>
              </div>
            </div>
          </div>

          {/* Need Help Section */}
          <div className="text-center mt-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Need Help Choosing?
            </h3>
            <p className="text-gray-600 mb-6">
              Our health experts can help you select the right package for your needs.
            </p>
            <a
              href="/get-in-touch"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-teal-600 hover:to-cyan-600 transition-all shadow-lg"
            >
              <MessageCircle className="h-5 w-5" />
              Talk to Our Experts
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}