import { X, Phone } from "lucide-react";

export default function MobileMenu({ onClose }) {
  return (
    <div className="lg:hidden">
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-80 bg-white/95 backdrop-blur-lg shadow-xl z-50">
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <img
              src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
              alt="Lab2Life"
              className="h-12 w-auto"
            />
            <button onClick={onClose}>
              <X className="h-6 w-6 text-gray-600" />
            </button>
          </div>

          <div className="space-y-6">
            <a
              href="/programs"
              className="block text-lg font-medium text-gray-900"
              onClick={onClose}
            >
              Programs
            </a>
            <a
              href="/about-us"
              className="block text-lg font-medium text-gray-900"
              onClick={onClose}
            >
              Our Doctors
            </a>
            <a
              href="/resources"
              className="block text-lg font-medium text-gray-900"
              onClick={onClose}
            >
              Resources
            </a>

            <div className="pt-6 border-t border-purple-100 space-y-4">
              <a
                href="/get-in-touch"
                className="block w-full text-center py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium"
                onClick={onClose}
              >
                Book Consultation
              </a>
              <a
                href="/check-lab-report"
                className="block w-full text-center py-3 border-2 border-purple-200 bg-white/50 rounded-full font-medium"
                onClick={onClose}
              >
                Upload Lab Report
              </a>
            </div>

            <div className="pt-6 border-t border-purple-100">
              <div className="flex items-center text-gray-600 mb-4">
                <Phone className="h-4 w-4 mr-2" />
                <span>9687603795</span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p>
                  <strong>Consults:</strong> consults@lab2life.com
                </p>
                <p>
                  <strong>Programs:</strong> info@lab2life.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
