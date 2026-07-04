"use client";

import { ArrowLeft } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import PageFooter from "../../components/home/PageFooter";
import Soma from "../../components/Soma";

export default function ReturnsRefundPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Soma />
      <PageHeader />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <a
            href="/"
            className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-purple-200/50 text-purple-700 rounded-full text-sm font-medium shadow-sm hover:bg-white/80 transition-all mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </a>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-100/50">
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
              Returns &
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 font-medium">
                Refund Policy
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
                Overview
              </h2>
              <p className="text-gray-700 leading-relaxed">
                At{" "}
                <img
                  alt="LAB2.LIFE"
                  src="https://e1a4c9d0d2f9f737c5e1.ucr.io/-/preview/https://api.urlbox.io/v1/NTYqWgJv5s0qDIxN/jpeg?url=https%3A%2F%2Flab2.life%2F&full_page=true&width=1024&max_height=2048&quality=80"
                  className="inline h-4 w-auto"
                />
                , we are committed to providing you with exceptional health
                consultation services. This policy outlines our approach to
                refunds and service satisfaction for our digital health programs
                and consultations.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Service Satisfaction Guarantee
              </h2>
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-4">
                <h3 className="text-lg font-medium text-green-900 mb-2">
                  30-Day Satisfaction Promise
                </h3>
                <p className="text-green-800">
                  We stand behind the quality of our programs. If you are not
                  satisfied with your program within the first 30 days, we will
                  work with you to find a solution or provide a refund.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Refund Eligibility
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Eligible for Full Refund
                  </h3>
                  <ul className="text-gray-700 space-y-1 list-disc list-inside">
                    <li>Request made within 30 days of program enrollment</li>
                    <li>
                      Technical issues preventing access to program materials
                    </li>
                    <li>
                      Program cancelled by Lab2Life due to unforeseen
                      circumstances
                    </li>
                    <li>Duplicate payments or billing errors</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Partial Refund Considerations
                  </h3>
                  <ul className="text-gray-700 space-y-1 list-disc list-inside">
                    <li>
                      Request made between 30-60 days with valid circumstances
                    </li>
                    <li>
                      Significant life changes preventing program completion
                    </li>
                    <li>
                      Health conditions that contraindicate program
                      participation
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Non-Refundable Services
              </h2>
              <ul className="text-gray-700 space-y-2 list-disc list-inside">
                <li>One-time consultations that have been completed</li>
                <li>Lab report analysis services that have been delivered</li>
                <li>Digital downloads and resources already accessed</li>
                <li>Program materials accessed beyond 50% completion</li>
                <li>Requests made after 60 days of program enrollment</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Refund Process
              </h2>
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-blue-900 mb-3">
                    How to Request a Refund
                  </h3>
                  <ol className="text-blue-800 space-y-2 list-decimal list-inside">
                    <li>Contact our support team at refunds@lab2life.com</li>
                    <li>
                      Include your order number and reason for refund request
                    </li>
                    <li>
                      Our team will review your request within 3-5 business days
                    </li>
                    <li>
                      If approved, refunds are processed within 7-10 business
                      days
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Processing Timeline
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">
                    Review Period
                  </h3>
                  <p className="text-gray-700">
                    3-5 business days for request evaluation
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">
                    Processing Time
                  </h3>
                  <p className="text-gray-700">
                    7-10 business days for approved refunds
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Payment Method Returns
              </h2>
              <ul className="text-gray-700 space-y-2 list-disc list-inside">
                <li>
                  <strong>Credit/Debit Cards:</strong> Refunded to original
                  payment method
                </li>
                <li>
                  <strong>Digital Wallets:</strong> Processed back to original
                  wallet
                </li>
                <li>
                  <strong>Bank Transfers:</strong> Refunded to originating
                  account
                </li>
                <li>
                  <strong>Cash Payments:</strong> Processed via bank transfer or
                  cheque
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Program Transfers
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Instead of a refund, you may be eligible to transfer your
                enrollment to a different Lab2Life program that better suits
                your needs. Transfer requests are evaluated on a case-by-case
                basis.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Exceptional Circumstances
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We understand that life can present unexpected challenges. If
                you experience exceptional circumstances that prevent you from
                completing your program, please contact our support team. We
                will review each case individually and work with you to find an
                appropriate solution.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Contact Information
              </h2>
              <p className="text-gray-700 leading-relaxed">
                For refund requests or questions about this policy, please
                contact us:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mt-4">
                <p className="text-gray-700">
                  <strong>Email:</strong> refunds@lab2life.com
                  <br />
                  <strong>Phone:</strong> 1800 102 0253
                  <br />
                  <strong>Business Hours:</strong> Monday - Friday, 9:00 AM -
                  6:00 PM IST
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Policy Updates
              </h2>
              <p className="text-gray-700 leading-relaxed">
                This policy may be updated from time to time. Any changes will
                be posted on this page with an updated effective date. Continued
                use of our services after changes constitutes acceptance of the
                new policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
