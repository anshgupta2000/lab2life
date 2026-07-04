import { Phone, ArrowUpRight } from "lucide-react";

export default function AssessmentHeader({ ctaText = "Get Help", ctaLink = "/get-in-touch", isFixed = false }) {
  const navClass = isFixed
    ? "fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100"
    : "bg-white/95 backdrop-blur-md border-b border-gray-100";

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center">
              <img
                src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
                alt="Lab2Life"
                className="h-10 w-auto"
              />
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center text-gray-600 mr-4">
              <Phone className="h-4 w-4 mr-2" />
              <span className="font-medium">9687603795</span>
            </div>
            <a
              href={ctaLink}
              className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-colors font-medium flex items-center gap-2"
            >
              {ctaText}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
