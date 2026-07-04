"use client";

import { useState } from "react";
import {
  Download,
  User,
  Mail,
  Phone,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export function DownloadSection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDownload = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Subscribe to newsletter first
      const newsletterResponse = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          name,
          source: "anti_inflammatory_meals_download",
        }),
      });

      if (!newsletterResponse.ok) {
        const data = await newsletterResponse.json();
        throw new Error(data.error || "Failed to process request");
      }

      setIsSubscribed(true);

      // Trigger download (in production, this would be an actual PDF file)
      setTimeout(() => {
        console.log("Download would start here");
      }, 1000);
    } catch (error) {
      console.error("Error:", error);
      setError(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Success Message */}
      {isSubscribed && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-3xl p-8 mb-12 text-center shadow-lg">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-green-400 to-emerald-400 rounded-full p-3 mb-4">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-3">
            Thank you for downloading!
          </h3>
          <p className="text-green-800 mb-4">
            Your complete anti-inflammatory meal guide is ready! Scroll down to
            explore all recipes.
          </p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-3xl p-8 mb-12 text-center shadow-lg">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-red-400 to-pink-400 rounded-full p-3 mb-4">
            <AlertCircle className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-red-900 mb-2">
            Download Failed
          </h3>
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Download Form */}
      {!isSubscribed && (
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-light text-gray-800 mb-4">
              Get Your Complete Anti-Inflammatory Recipe Collection
            </h3>
            <p className="text-gray-600">
              Join thousands reducing inflammation naturally with these
              delicious Indian recipes
            </p>
          </div>

          <form
            onSubmit={handleDownload}
            className="max-w-md mx-auto space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-green-700 mb-2"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-green-400 h-5 w-5" />
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-green-200 focus:ring-2 focus:ring-green-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-green-700 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-green-400 h-5 w-5" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-green-200 focus:ring-2 focus:ring-green-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-green-700 mb-2"
              >
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-green-400 h-5 w-5" />
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-green-200 focus:ring-2 focus:ring-green-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-4 px-6 rounded-xl font-medium text-lg hover:from-green-600 hover:to-teal-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Download className="h-5 w-5 mr-3" />
                  Download Recipe Collection
                </>
              )}
            </button>

            <p className="text-xs text-gray-500 text-center">
              By downloading, you agree to receive our newsletter with health
              tips and recipes. Unsubscribe anytime.
            </p>
          </form>
        </div>
      )}
    </>
  );
}
