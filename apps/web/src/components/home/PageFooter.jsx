export default function PageFooter() {
  return (
    <footer className="bg-gradient-to-br from-blue-50/80 to-cyan-50/80 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <img
              src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
              alt="Lab2Life"
              className="h-14 w-auto mb-6"
            />
            <p className="text-lg text-gray-600 mb-6 max-w-md leading-relaxed">
              Bridging precision science with healing lifestyle medicine. Where
              diagnostics meet transformation.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://twitter.com/lab2life"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-600 bg-white/60 backdrop-blur-sm p-2 rounded-full border border-teal-100/50 transition-colors"
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/lab2life"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-600 bg-white/60 backdrop-blur-sm p-2 rounded-full border border-teal-100/50 transition-colors"
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/lab2life"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-600 bg-white/60 backdrop-blur-sm p-2 rounded-full border border-teal-100/50 transition-colors"
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-900 mb-4">
              Company
            </h4>
            <ul className="space-y-3 text-base text-gray-600">
              <li>
                <a
                  href="/about-us"
                  className="hover:text-teal-600 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/resources"
                  className="hover:text-teal-600 transition-colors"
                >
                  Resources
                </a>
              </li>
              <li>
                <a
                  href="/get-in-touch"
                  className="hover:text-teal-600 transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/book-a-test"
                  className="hover:text-teal-600 transition-colors"
                >
                  Book Tests
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-3 text-base text-gray-600">
              <li>
                <a
                  href="/privacy-policy"
                  className="hover:text-teal-600 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/returns-refund-policy"
                  className="hover:text-teal-600 transition-colors"
                >
                  Returns & Refund Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-conditions"
                  className="hover:text-teal-600 transition-colors"
                >
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-teal-200/50 pt-8 text-center text-gray-500 text-base">
          <p>
            &copy; 2025 Lab2Life. All rights reserved. Where diagnostics meet
            transformation.
          </p>
        </div>
      </div>
    </footer>
  );
}
