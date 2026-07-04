export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <img
              src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
              alt="Lab2Life"
              className="h-10 w-auto mb-4 filter brightness-0 invert"
            />
            <p className="text-gray-400 text-sm">
              Turning lab reports into lifestyle change. Where diagnostics meet
              dignity and design your healing.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Programs</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="/programs/blood-report"
                  className="hover:text-white transition-colors"
                >
                  Blood Report Analysis
                </a>
              </li>
              <li>
                <a
                  href="/programs/sugar-code"
                  className="hover:text-white transition-colors"
                >
                  Sugar Code
                </a>
              </li>
              <li>
                <a
                  href="/programs/cholesterol"
                  className="hover:text-white transition-colors"
                >
                  Heart Health
                </a>
              </li>
              <li>
                <a
                  href="/programs/weight-rewind"
                  className="hover:text-white transition-colors"
                >
                  Weight Rewind
                </a>
              </li>
              <li>
                <a
                  href="/programs/gut-check"
                  className="hover:text-white transition-colors"
                >
                  Gut Check
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="/resources"
                  className="hover:text-white transition-colors"
                >
                  Health Articles
                </a>
              </li>
              <li>
                <a
                  href="/resources"
                  className="hover:text-white transition-colors"
                >
                  Video Library
                </a>
              </li>
              <li>
                <a
                  href="/resources"
                  className="hover:text-white transition-colors"
                >
                  Free Downloads
                </a>
              </li>
              <li>
                <a
                  href="/resources"
                  className="hover:text-white transition-colors"
                >
                  Assessment Tools
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="/get-in-touch"
                  className="hover:text-white transition-colors"
                >
                  Get In Touch
                </a>
              </li>
              <li>
                <a href="/login" className="hover:text-white transition-colors">
                  Login
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/lab2life"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com/lab2life"
                  className="hover:text-white transition-colors"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/company/lab2life"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Lab2Life. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
