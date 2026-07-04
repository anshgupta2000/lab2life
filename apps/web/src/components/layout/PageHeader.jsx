"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Home, Users, Info, BookOpen } from "lucide-react";
import MobileMenu from "./MobileMenu";

export default function PageHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: "Home",
      href: "/",
      icon: Home,
    },
    {
      label: "Programs",
      href: "/programs",
      icon: Users,
    },
    {
      label: "Workshops",
      href: "/workshops",
      icon: BookOpen,
    },
    {
      label: "About Us",
      href: "/about-us",
      icon: Info,
    },
    {
      label: "Resources",
      href: "/resources",
      icon: BookOpen,
    },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-xl z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <a
                href="/"
                className="flex items-center gap-3 transition-transform duration-200 hover:scale-105"
              >
                <img
                  src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
                  alt="Lab2Life"
                  className="h-16 w-auto"
                />
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center">
              <div className="flex items-center space-x-1">
                {navigationItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className="group relative px-6 py-3 text-gray-700 hover:text-purple-600 transition-all duration-300 ease-in-out"
                    >
                      <div className="flex items-center gap-2 font-medium text-base">
                        <IconComponent className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                        <span>{item.label}</span>
                      </div>

                      {/* Hover underline effect */}
                      <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transform scale-x-0 transition-transform duration-300 ease-in-out group-hover:scale-x-100 rounded-full"></div>

                      {/* Subtle background hover effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 -z-10"></div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center">
                <a
                  href="/get-in-touch"
                  className="group relative px-6 py-3 text-purple-700 font-medium border-2 border-purple-200 bg-white/70 backdrop-blur-sm rounded-full hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <span className="flex items-center gap-2">
                    Book Consultation
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navigation */}
      <div className="h-20"></div>

      {mobileMenuOpen && (
        <MobileMenu onClose={() => setMobileMenuOpen(false)} />
      )}
    </>
  );
}
