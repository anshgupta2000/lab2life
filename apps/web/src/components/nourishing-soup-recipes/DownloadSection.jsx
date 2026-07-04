import {
  Download,
  User,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

export default function DownloadSection({
  isSubscribed,
  error,
  handleDownload,
  name,
  setName,
  email,
  setEmail,
  phone,
  setPhone,
  isLoading,
}) {
  return (
    <>
      {isSubscribed && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-3xl p-8 mb-12 text-center shadow-lg">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-green-400 to-emerald-400 rounded-full p-3 mb-4">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-green-900 mb-3">
            Thank you for downloading!
          </h3>
          <p className="text-green-800 mb-4">
            Your complete soup recipe collection is ready! Scroll down to
            explore all 30+ healing recipes.
          </p>
        </div>
      )}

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

      {!isSubscribed && (
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-light text-gray-800 mb-4">
              Get Your Complete Healing Soup Collection
            </h3>
            <p className="text-gray-600">
              Join thousands creating nourishing, healing meals at home
            </p>
          </div>

          <form
            onSubmit={handleDownload}
            className="max-w-md mx-auto space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-amber-700 mb-2"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-400 h-5 w-5" />
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-amber-200 focus:ring-2 focus:ring-amber-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-amber-700 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-400 h-5 w-5" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-amber-200 focus:ring-2 focus:ring-amber-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-amber-700 mb-2"
              >
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-400 h-5 w-5" />
                <input
                  type="tel"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-amber-200 focus:ring-2 focus:ring-amber-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 px-6 rounded-xl font-medium text-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Download className="h-5 w-5 mr-3" />
                  Download Complete Collection
                </>
              )}
            </button>

            <p className="text-xs text-gray-500 text-center">
              By downloading, you agree to receive our newsletter with healing
              recipes and wellness tips. Unsubscribe anytime.
            </p>
          </form>
        </div>
      )}
    </>
  );
}
