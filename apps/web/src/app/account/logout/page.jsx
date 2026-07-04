"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, LogOut, CheckCircle } from "lucide-react";
import useAuth from "@/utils/useAuth";
import useUser from "@/utils/useUser";

export default function LogoutPage() {
  const [loading, setLoading] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const { signOut } = useAuth();
  const { data: user, loading: userLoading } = useUser();

  useEffect(() => {
    // If user is not authenticated, redirect to home
    if (!userLoading && !user) {
      window.location.href = "/";
    }
  }, [user, userLoading]);

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut({
        callbackUrl: "/",
        redirect: false,
      });
      setIsLoggedOut(true);
      // Redirect after showing success message
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (error) {
      console.error("Sign out error:", error);
      setLoading(false);
    }
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="w-full max-w-md relative z-10">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-purple-100/50 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              
              <h1 className="text-2xl font-light text-gray-900 mb-2">
                Successfully Signed Out
              </h1>
              <p className="text-gray-600">
                You have been securely signed out of your Lab2Life account.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-gray-500">
                Redirecting you to the homepage...
              </p>
              
              <a
                href="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all font-medium shadow-xl"
              >
                Return to Home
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
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogOut className="w-8 h-8 text-purple-600" />
              </div>
            </div>
            
            <h1 className="text-3xl font-light text-gray-900 mb-2">
              Sign Out
            </h1>
            <p className="text-gray-600">
              {user?.email ? `Signed in as ${user.email}` : "Are you sure you want to sign out?"}
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleSignOut}
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-xl"
            >
              {loading ? "Signing Out..." : "Sign Out"}
            </button>
            
            <a
              href="/"
              className="w-full px-6 py-3 border-2 border-purple-200 bg-white/60 backdrop-blur-sm text-gray-700 rounded-xl hover:border-purple-300 hover:bg-white/80 transition-all font-medium shadow-lg text-center block"
            >
              Cancel
            </a>
          </div>

          <div className="mt-6 pt-6 border-t border-purple-100/50">
            <p className="text-xs text-gray-500 text-center">
              Your session will be securely terminated and you'll be redirected to the homepage.
            </p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              Secure Session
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