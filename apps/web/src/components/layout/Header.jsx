"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Home, CreditCard } from "lucide-react";
import MobileMenu from "./MobileMenu";
import BrandName from "../BrandName";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg z-50 border-b border-teal-100/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <BrandName size="large" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <a
              href="/"
              className="flex items-center gap-2 font-semibold text-lg text-gray-700 hover:text-teal-600 transition-colors"
            >
              <Home className="h-5 w-5" />
              Home
            </a>
            <a
              href="/programs"
              className="font-semibold text-lg text-gray-700 hover:text-teal-600 transition-colors"
            >
              Programs
            </a>
            <a
              href="/book-a-test"
              className="font-semibold text-lg text-gray-700 hover:text-teal-600 transition-colors"
            >
              Book a Test
            </a>
            <a
              href="/about-us"
              className="font-semibold text-lg text-gray-700 hover:text-teal-600 transition-colors"
            >
              Our Doctors
            </a>
            <a
              href="/resources"
              className="font-semibold text-lg text-gray-700 hover:text-teal-600 transition-colors"
            >
              Resources
            </a>
            <a
              href="/admin/dashboard"
              className="font-semibold text-lg text-purple-600 hover:text-purple-700 transition-colors"
            >
              Admin
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="/get-in-touch"
                className="px-7 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all font-semibold flex items-center gap-2 shadow-lg text-lg"
              >
                Book Consultation
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <MobileMenu onClose={() => setMobileMenuOpen(false)} />
      )}
    </nav>
  );
}
