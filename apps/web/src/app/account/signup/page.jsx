"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Eye, EyeOff, Check } from "lucide-react";
import useAuth from "@/utils/useAuth";

export default function SignupPage() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { signUpWithCredentials } = useAuth();

  // Check for URL error parameters
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const urlError = urlParams.get("error");
      if (urlError) {
        const errorMessages = {
          Configuration:
            "There's a problem with the authentication setup. Please try again later.",
          AccessDenied:
            "Access denied. Please try again with different details.",
          Verification:
            "Verification failed. Please check your email format and try again.",
          Default: "An authentication error occurred. Please try again.",
        };
        setError(errorMessages[urlError] || errorMessages.Default);
      }
    }
  }, []);

  // Password validation
  const passwordChecks = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
  };

  const isValidPassword = Object.values(passwordChecks).every((check) => check);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (!isValidPassword) {
      setError("Please ensure your password meets all requirements");
      setLoading(false);
      return;
    }

    try {
      await signUpWithCredentials({
        email,
        password,
        callbackUrl: "/admin/dashboard",
        redirect: true,
      });
    } catch (err) {
      const errorMessages = {
        OAuthSignin:
          "Couldn't start sign-up. Please try again or use a different method.",
        OAuthCallback: "Sign-up failed after redirecting. Please try again.",
        OAuthCreateAccount:
          "Couldn't create an account with this sign-up option. Try another one.",
        EmailCreateAccount:
          "This email can't be used. It may already be registered.",
        Callback: "Something went wrong during sign-up. Please try again.",
        OAuthAccountNotLinked:
          "This account is linked to a different sign-in method. Try using that instead.",
        CredentialsSignin:
          "Invalid email or password. If you already have an account, try signing in instead.",
        AccessDenied: "You don't have permission to sign up.",
        Configuration:
          "Sign-up isn't working right now. Please try again later.",
        Verification: "Your sign-up link has expired. Request a new one.",
      };

      setError(
        errorMessages[err.message] || "Something went wrong. Please try again.",
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-purple-100/50">
          {/* Header */}
          <div className="text-center mb-8">
            <a
              href="/"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </a>

            <div className="mb-4">
              <img
                src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
                alt="Lab2Life"
                className="h-16 w-auto mx-auto"
              />
            </div>

            <h1 className="text-3xl font-light text-gray-900 mb-2">
              Join Lab2Life
            </h1>
            <p className="text-gray-600">
              Start your personalized health journey today
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="relative">
                <input
                  required
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  required
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-500 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              {/* Password Requirements */}
              {password && (
                <div className="mt-3 p-3 bg-purple-50/50 backdrop-blur-sm border border-purple-100/50 rounded-xl">
                  <p className="text-xs font-medium text-gray-700 mb-2">
                    Password requirements:
                  </p>
                  <div className="space-y-1">
                    <div
                      className={`flex items-center text-xs ${passwordChecks.length ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 mr-2 ${passwordChecks.length ? "opacity-100" : "opacity-30"}`}
                      />
                      At least 8 characters
                    </div>
                    <div
                      className={`flex items-center text-xs ${passwordChecks.lowercase ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 mr-2 ${passwordChecks.lowercase ? "opacity-100" : "opacity-30"}`}
                      />
                      One lowercase letter
                    </div>
                    <div
                      className={`flex items-center text-xs ${passwordChecks.uppercase ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 mr-2 ${passwordChecks.uppercase ? "opacity-100" : "opacity-30"}`}
                      />
                      One uppercase letter
                    </div>
                    <div
                      className={`flex items-center text-xs ${passwordChecks.number ? "text-green-600" : "text-gray-500"}`}
                    >
                      <Check
                        className={`h-3 w-3 mr-2 ${passwordChecks.number ? "opacity-100" : "opacity-30"}`}
                      />
                      One number
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !isValidPassword}
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-xl"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            {/* Terms */}
            <p className="text-xs text-gray-500 text-center">
              By creating an account, you agree to our Terms of Service and
              Privacy Policy
            </p>

            {/* Sign In Link */}
            <div className="text-center pt-4">
              <p className="text-gray-600">
                Already have an account?{" "}
                <a
                  href={`/account/signin${
                    typeof window !== "undefined" ? window.location.search : ""
                  }`}
                  className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                >
                  Sign in here
                </a>
              </p>
            </div>
          </form>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              Secure Registration
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
              HIPAA Compliant
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
