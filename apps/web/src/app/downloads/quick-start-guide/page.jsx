"use client";

import { useState } from "react";
import { Download, Check, ArrowLeft, FileText, Star } from "lucide-react";

export default function QuickStartGuidePage() {
  const [email, setEmail] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [hasDownloaded, setHasDownloaded] = useState(false);
  const [error, setError] = useState("");

  const handleDownload = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsDownloading(true);
    setError("");

    try {
      // Track the email for newsletter/marketing
      const newsletterResponse = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          name: "",
          source: "quick-start-guide",
        }),
      });

      // Start the PDF download
      const downloadResponse = await fetch("/api/download/quick-start-guide", {
        method: "GET",
      });

      if (downloadResponse.ok) {
        // Create download link
        const blob = await downloadResponse.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Lab2Life-Health-Quick-Start-Guide.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        setHasDownloaded(true);
      } else {
        throw new Error("Download failed");
      }
    } catch (err) {
      console.error("Download error:", err);
      setError("Download failed. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  if (hasDownloaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-green-100/50 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Download Started!
            </h1>
            <p className="text-gray-600">
              Your Health Quick Start Guide should be downloading now. Check your downloads folder.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-2">What's Next?</h3>
              <ul className="text-sm text-blue-800 space-y-1 text-left">
                <li>• Review the essential lab markers</li>
                <li>• Implement the 3 daily health habits</li>
                <li>• Consider booking a discovery call</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/get-in-touch"
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                Book Discovery Call
              </a>
              <a
                href="/"
                className="flex-1 px-6 py-3 border-2 border-gray-300 bg-white text-gray-700 rounded-full font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all"
              >
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-lg w-full relative z-10">
        {/* Back Button */}
        <a
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </a>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-purple-100/50">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="h-12 w-12 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Health Quick Start Guide
            </h1>
            <p className="text-gray-600 mb-4">
              Get your FREE 2-page guide to kickstart your health journey
            </p>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 mb-6">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span>Expert-approved</span>
              </div>
              <div className="flex items-center">
                <Check className="h-4 w-4 text-green-500 mr-1" />
                <span>Science-based</span>
              </div>
            </div>
          </div>

          {/* What's Included */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-4 text-center">
              What's included in your guide:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start p-3 bg-green-50 rounded-xl border border-green-200">
                <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-green-800">Essential lab markers to track</span>
              </div>
              <div className="flex items-start p-3 bg-blue-50 rounded-xl border border-blue-200">
                <Check className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-blue-800">Quick lifestyle optimization tips</span>
              </div>
              <div className="flex items-start p-3 bg-purple-50 rounded-xl border border-purple-200">
                <Check className="h-5 w-5 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-purple-800">3 simple daily health habits</span>
              </div>
              <div className="flex items-start p-3 bg-orange-50 rounded-xl border border-orange-200">
                <Check className="h-5 w-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-orange-800">When to seek professional help</span>
              </div>
            </div>
          </div>

          {/* Download Form */}
          <form onSubmit={handleDownload} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email to download"
                className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-500"
                required
              />
              <p className="text-xs text-gray-500">
                We'll send you occasional health tips and updates. Unsubscribe anytime.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isDownloading}
              className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg shadow-xl flex items-center justify-center gap-2"
            >
              {isDownloading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Preparing Download...
                </>
              ) : (
                <>
                  <Download className="h-5 w-5" />
                  Download Free Guide
                </>
              )}
            </button>
          </form>

          {/* Trust Footer */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              ⭐ Trusted by 8,000+ health enthusiasts • 🔒 Your data is secure
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}