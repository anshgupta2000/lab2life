import { User, Mail, Phone, Download } from "lucide-react";

export default function DownloadForm({
  name,
  setName,
  email,
  setEmail,
  phone,
  setPhone,
  isLoading,
  handleDownload,
}) {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-light text-gray-800 mb-4">
          Get Your Complete Recipe Collection
        </h3>
        <p className="text-gray-600">
          Join thousands creating healthier lives with these
          nutrient-packed recipes
        </p>
      </div>

      <form
        onSubmit={handleDownload}
        className="max-w-md mx-auto space-y-6"
      >
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-orange-700 mb-2"
          >
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-400 h-5 w-5" />
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
              placeholder="Enter your full name"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-orange-700 mb-2"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-400 h-5 w-5" />
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
              placeholder="your.email@example.com"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-orange-700 mb-2"
          >
            Phone Number (Optional)
          </label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-400 h-5 w-5" />
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-orange-200 focus:ring-2 focus:ring-orange-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-4 px-6 rounded-xl font-medium text-lg hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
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
          By downloading, you agree to receive our newsletter with health
          tips and recipes. Unsubscribe anytime.
        </p>
      </form>
    </div>
  );
}
