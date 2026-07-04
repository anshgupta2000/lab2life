"use client";

import { ArrowLeft } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import PageFooter from "../../components/home/PageFooter";
import Soma from "../../components/Soma";

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Soma />
      <PageHeader />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <a
            href="/"
            className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 text-purple-700 rounded-full text-lg font-semibold shadow-sm hover:bg-white/80 transition-all mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </a>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-100/50">
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
              Terms &
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
                Conditions
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Last updated: January 1, 2024
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-purple-100/50 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Agreement to Terms
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                By accessing Lab2Life's services, you accept and agree to be
                bound by these terms. If you do not agree, please do not use our
                services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Services Description
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Lab2Life provides health consultation services, lifestyle
                medicine programs, and educational resources including:
              </p>
              <ul className="text-lg text-gray-700 space-y-2 list-disc list-inside">
                <li>Personal health consultations and assessments</li>
                <li>Lab report analysis and interpretation</li>
                <li>Structured health transformation programs</li>
                <li>Educational content and digital health tools</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Medical Disclaimer
              </h2>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="text-xl font-medium text-yellow-900 mb-2">
                  Important Notice
                </h3>
                <p className="text-lg text-yellow-800 leading-relaxed">
                  Our services are for educational purposes only. Lab2Life does
                  not provide medical advice, diagnosis, or treatment. Always
                  consult qualified healthcare professionals for medical
                  conditions.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                User Responsibilities
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">
                    Account Security
                  </h3>
                  <ul className="text-lg text-gray-700 space-y-1 list-disc list-inside">
                    <li>
                      Maintain confidentiality of your account credentials
                    </li>
                    <li>Notify us immediately of unauthorized access</li>
                    <li>
                      Take responsibility for all activities under your account
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">
                    Acceptable Use
                  </h3>
                  <ul className="text-lg text-gray-700 space-y-1 list-disc list-inside">
                    <li>
                      Use services for personal, non-commercial purposes only
                    </li>
                    <li>Provide accurate and complete information</li>
                    <li>Respect intellectual property rights</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Payment Terms
              </h2>
              <ul className="text-lg text-gray-700 space-y-2 list-disc list-inside">
                <li>All fees are clearly stated before purchase</li>
                <li>
                  Payments are processed securely through approved gateways
                </li>
                <li>Refunds are subject to our Returns & Refund Policy</li>
                <li>We reserve the right to change pricing with notice</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Intellectual Property
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                All content, materials, and resources provided by Lab2Life are
                protected by intellectual property laws including:
              </p>
              <ul className="text-lg text-gray-700 space-y-2 list-disc list-inside">
                <li>Program content, methodologies, and protocols</li>
                <li>Educational materials and assessments</li>
                <li>Website design, text, graphics, and multimedia</li>
                <li>Trademarks, logos, and brand elements</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Privacy & Data Protection
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Your privacy is important to us. Our collection, use, and
                protection of your personal information is governed by our
                Privacy Policy, incorporated by reference into these Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Limitation of Liability
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                To the fullest extent permitted by law, Lab2Life shall not be
                liable for:
              </p>
              <ul className="text-lg text-gray-700 space-y-2 list-disc list-inside">
                <li>Indirect, incidental, or consequential damages</li>
                <li>Health outcomes or medical complications</li>
                <li>Technical issues or service interruptions</li>
                <li>Loss of data or unauthorized access by third parties</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Contact Information
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                If you have questions about these Terms and Conditions, please
                contact us:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mt-4">
                <p className="text-lg text-gray-700">
                  <strong>Email:</strong> legal@lab2life.com
                  <br />
                  <strong>Phone:</strong> 1800 102 0253
                  <br />
                  <strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM IST
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Acknowledgment
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                By using Lab2Life's services, you acknowledge that you have
                read, understood, and agree to be bound by these Terms and
                Conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
