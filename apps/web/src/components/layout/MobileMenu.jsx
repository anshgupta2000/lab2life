import { Phone, X, CreditCard } from "lucide-react";

export default function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-50"
      onClick={onClose}
    >
      <div
        className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <img
              src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
              alt="Lab2Life"
              className="h-10 w-auto"
            />
            <button onClick={onClose}>
              <X className="h-6 w-6 text-gray-600" />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <div className="space-y-4">
                <a
                  href="/"
                  className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  <div className="font-semibold text-gray-900 text-xl">
                    Home
                  </div>
                </a>
                <a
                  href="/about-us"
                  className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  <div className="font-semibold text-gray-900 text-xl">
                    About Us
                  </div>
                </a>
                <a
                  href="/programs"
                  className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  <div className="font-semibold text-gray-900 text-xl">
                    Our Programs
                  </div>
                </a>
                <a
                  href="/workshops"
                  className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  <div className="font-semibold text-gray-900 text-xl">
                    Workshops
                  </div>
                </a>
                <a
                  href="/book-a-test"
                  className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  <div className="font-semibold text-gray-900 text-xl">
                    Book a Test
                  </div>
                </a>
                <a
                  href="/pay-now"
                  className="flex items-center p-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg"
                  onClick={onClose}
                >
                  <CreditCard className="h-6 w-6 text-white mr-3" />
                  <div className="font-semibold text-white text-xl">
                    Pay Now
                  </div>
                </a>
                <a
                  href="/resources"
                  className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  <div className="font-semibold text-gray-900 text-xl">
                    Resources
                  </div>
                </a>
                <a
                  href="/get-in-touch"
                  className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  <div className="font-semibold text-gray-900 text-xl">
                    Get in Touch
                  </div>
                </a>
                <a
                  href="/admin/dashboard"
                  className="flex items-center p-3 rounded-lg hover:bg-purple-50 transition-colors"
                  onClick={onClose}
                >
                  <div className="font-semibold text-purple-600 text-xl">
                    Admin Dashboard
                  </div>
                </a>
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="space-y-4">
                <a
                  href="/login"
                  className="block border-2 border-gray-300 text-gray-700 text-center py-4 px-6 rounded-full hover:border-gray-400 hover:bg-gray-50 transition-colors font-semibold text-lg"
                  onClick={onClose}
                >
                  Login / Register
                </a>
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="flex items-center text-gray-600 mb-4">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold text-lg">1800 102 0253</span>
              </div>
              <div className="text-base text-gray-600 space-y-1">
                <p>
                  <strong>For Consults:</strong> consults@lab2life.com
                </p>
                <p>
                  <strong>For Programs:</strong> info@lab2life.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
