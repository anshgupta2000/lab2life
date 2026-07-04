"use client";

import { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LoadingButton from "@/components/LoadingButton";
import { consultationPackages } from "@/data/consultationPackages";
import { Check, Shield, Clock, CreditCard, ArrowLeft } from "lucide-react";

export default function ConsultationPaymentPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [packageDetails, setPackageDetails] = useState(null);
  const [searchParams, setSearchParams] = useState({});

  useEffect(() => {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const params = {
      package: urlParams.get("package"),
      case_id: urlParams.get("case_id"),
      amount: urlParams.get("amount"),
      title: urlParams.get("title"),
    };
    setSearchParams(params);

    if (params.package) {
      const pkg = consultationPackages.find((p) => p.id === params.package);
      setPackageDetails(pkg);
    }
  }, []);

  const handlePayment = async () => {
    if (!packageDetails || !searchParams.case_id) {
      setError("Missing required information. Please try again.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Create Razorpay order for consultation
      const orderResponse = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: packageDetails.price * 100, // Convert to paise
          currency: "INR",
          receipt: `consultation_${searchParams.case_id}_${Date.now()}`,
          notes: {
            consultation_package: packageDetails.id,
            case_id: searchParams.case_id,
            package_title: packageDetails.title,
            type: "consultation",
          },
        }),
      });

      if (!orderResponse.ok) {
        throw new Error("Failed to create payment order");
      }

      const orderData = await orderResponse.json();

      // Initialize Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Lab2Life",
        description: `${packageDetails.title} - Case: ${searchParams.case_id}`,
        order_id: orderData.id,
        handler: async function (response) {
          try {
            // Verify payment
            const verifyResponse = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                consultation_package: packageDetails.id,
                case_id: searchParams.case_id,
                type: "consultation",
              }),
            });

            if (verifyResponse.ok) {
              // Redirect to success page
              window.location.href = `/consultations/success?case_id=${searchParams.case_id}&package=${packageDetails.id}`;
            } else {
              throw new Error("Payment verification failed");
            }
          } catch (error) {
            console.error("Payment verification error:", error);
            setError("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: "",
          email: "",
          contact: "",
        },
        theme: {
          color: "#9333ea",
        },
        modal: {
          ondismiss: function () {
            setIsLoading(false);
          },
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.error("Payment error:", error);
      setError("Payment failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!packageDetails || !searchParams.case_id) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
        <Header />
        <main className="pt-20">
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Invalid Payment Request
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Missing required information. Please select a consultation package
              first.
            </p>
            <a
              href="/consultations"
              className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header />
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Back Button */}
          <a
            href={`/consultations?case_id=${searchParams.case_id}`}
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium mb-8"
          >
            <ArrowLeft size={20} />
            Back to Packages
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Package Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Complete Your Payment
              </h1>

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
                    <h2 className="text-xl font-bold text-gray-900">
                      {packageDetails.title}
                    </h2>
                    <p className="text-gray-700">
                      {packageDetails.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold text-gray-900">
                    ₹{packageDetails.price}
                  </span>
                  {packageDetails.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      ₹{packageDetails.originalPrice}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{packageDetails.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield size={16} />
                    <span>{packageDetails.deliveryTime}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <h3 className="font-semibold text-gray-900">
                  What's included:
                </h3>
                {packageDetails.features.slice(0, 5).map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check
                      size={16}
                      className="text-green-500 mt-1 flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                  <span>Case ID:</span>
                  <span className="font-medium">{searchParams.case_id}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Package:</span>
                  <span className="font-medium">{packageDetails.id}</span>
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Payment Details
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold">₹{packageDetails.price}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Taxes & Fees:</span>
                  <span className="font-semibold">₹0</span>
                </div>
                <div className="flex justify-between items-center py-3 text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-purple-600">
                    ₹{packageDetails.price}
                  </span>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <p className="text-red-800 text-sm">{error}</p>
                </div>
              )}

              <LoadingButton
                onClick={handlePayment}
                loading={isLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <CreditCard size={20} className="mr-2" />
                Pay ₹{packageDetails.price} Securely
              </LoadingButton>

              <div className="mt-6 text-center">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-2">
                  <Shield size={16} />
                  <span>Secure payment powered by Razorpay</span>
                </div>
                <p className="text-xs text-gray-400">
                  Your payment information is encrypted and secure
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Razorpay Script */}
      <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
    </div>
  );
}
