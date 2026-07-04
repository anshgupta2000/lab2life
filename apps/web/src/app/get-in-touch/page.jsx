"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  Search,
  User,
  Menu,
  X,
  MessageSquare,
  ArrowRight,
  Users,
  Award,
  Heart,
  Calendar,
  Clock,
  CheckCircle,
  MapPin,
  CreditCard,
} from "lucide-react";
import Soma from "../../components/Soma";
import PageHeader from "../../components/layout/PageHeader";
import PageFooter from "../../components/home/PageFooter";
import BrandName from "../../components/BrandName";

export default function GetInTouchPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    query: "",
    preferredTime: "",
    healthGoals: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Something went wrong");
      }

      const result = await response.json();
      console.log("Form submitted successfully:", result);

      setShowSuccess(true);
      setFormData({
        fullName: "",
        phoneNumber: "",
        email: "",
        query: "",
        preferredTime: "",
        healthGoals: "",
      });

      // Hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error submitting your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      info: "+91 9687603795",
      subtitle: "Quick response guaranteed",
      gradient: "from-green-100 to-emerald-100",
      iconColor: "text-green-600",
    },
    {
      icon: Mail,
      title: "Email",
      info: "contact@lab2.life",
      subtitle: "Detailed inquiries welcome",
      gradient: "from-blue-100 to-cyan-100",
      iconColor: "text-blue-600",
    },
    {
      icon: Phone,
      title: "Call Us",
      info: "9687603795",
      subtitle: "Mon-Sat, 9 AM - 7 PM",
      gradient: "from-orange-100 to-amber-100",
      iconColor: "text-orange-600",
    },
    {
      icon: Clock,
      title: "Response Time",
      info: "Within 24 hours",
      subtitle: "We'll get back to you soon",
      gradient: "from-purple-100 to-pink-100",
      iconColor: "text-purple-600",
    },
  ];

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
        <Soma />
        <PageHeader />

        <div className="pt-32 pb-20 px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-green-100/50">
              <div className="p-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 w-20 h-20 mx-auto mb-8 flex items-center justify-center shadow-lg">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl font-light text-gray-900 mb-6">
                Message Sent Successfully!
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Thank you for reaching out. We'll get back to you within 24
                hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/"
                  className="px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all font-medium"
                >
                  Back to Home
                </a>
                <a
                  href="/programs"
                  className="px-8 py-3 border-2 border-teal-200 bg-white/50 text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/70 transition-all font-medium"
                >
                  Explore Programs
                </a>
              </div>
            </div>
          </div>
        </div>

        <PageFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      <Soma />
      <PageHeader />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-200/30 to-teal-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-teal-200/20 to-cyan-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* LAB2LIFE Branding */}
          <div className="mb-8">
            <BrandName
              size="large"
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-teal-500 to-cyan-500 tracking-wide"
            />
          </div>

          <div className="mb-8">
            <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-teal-100 border border-blue-200/50 text-blue-700 rounded-full text-base font-medium shadow-sm">
              <MessageSquare className="h-4 w-4 mr-2" />
              Board-Certified Lifestyle Medicine Physicians
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-8 leading-tight">
            Get In
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-teal-500 to-cyan-500 font-medium">
              Touch
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Ready to transform your health? Connect with our board-certified
            lifestyle medicine physicians and start your journey to optimal
            wellness.
          </p>

          <div className="flex items-center justify-center gap-8 text-gray-500 text-base">
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full">
              <Award className="h-5 w-5 text-yellow-500" />
              <span>Board-Certified Doctors</span>
            </div>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full">
              <Heart className="h-5 w-5 text-red-500" />
              <span>95% Success Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-gradient-to-r from-cyan-50/30 via-teal-50/30 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              How to Reach Us
            </h2>
            <p className="text-xl text-gray-600">
              Multiple ways to connect with our healthcare team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((contact, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${contact.gradient} backdrop-blur-sm rounded-3xl p-8 text-center shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 cursor-pointer`}
              >
                <div
                  className={`p-4 rounded-2xl bg-white/60 backdrop-blur-sm ${contact.iconColor} w-fit mx-auto mb-6 shadow-sm`}
                >
                  <contact.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {contact.title}
                </h3>
                <p className="text-lg font-medium text-gray-800 mb-2">
                  {contact.info}
                </p>
                <p className="text-gray-600 text-sm">{contact.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-br from-cyan-50/50 via-teal-50/50 to-blue-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-teal-100/50">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-light text-gray-900 mb-6">
                Book Your Consultation
              </h2>
              <p className="text-xl text-gray-600">
                Fill out the form below and we'll get back to you within 24
                hours
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-gray-700 mb-3"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-teal-200/50 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-sm font-medium text-gray-700 mb-3"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-teal-200/50 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-3"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-teal-200/50 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="preferredTime"
                  className="block text-sm font-medium text-gray-700 mb-3"
                >
                  Preferred Time
                </label>
                <select
                  id="preferredTime"
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleInputChange}
                  className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-teal-200/50 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select preferred time</option>
                  <option value="morning">Morning (9AM - 12PM)</option>
                  <option value="afternoon">Afternoon (12PM - 4PM)</option>
                  <option value="evening">Evening (4PM - 6PM)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="healthGoals"
                  className="block text-sm font-medium text-gray-700 mb-3"
                >
                  Health Goals & Concerns
                </label>
                <textarea
                  id="healthGoals"
                  name="healthGoals"
                  value={formData.healthGoals}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-teal-200/50 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell us about your health goals and what you'd like to achieve"
                />
              </div>

              <div>
                <label
                  htmlFor="query"
                  className="block text-sm font-medium text-gray-700 mb-3"
                >
                  Additional Message *
                </label>
                <textarea
                  id="query"
                  name="query"
                  value={formData.query}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-6 py-4 bg-white/60 backdrop-blur-sm border border-teal-200/50 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell us about your health concerns, lab reports you'd like analyzed, or any questions about our services..."
                />
              </div>

              <div className="text-center pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-12 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium text-lg shadow-xl disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-3" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-teal-900 to-cyan-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-4xl font-light mb-8">What to Expect</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-2xl font-bold text-teal-400 mb-2">
                24 Hours
              </div>
              <div className="text-gray-300 text-sm">Response Time</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-2xl font-bold text-green-400 mb-2">Free</div>
              <div className="text-gray-300 text-sm">Initial Consultation</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-2xl font-bold text-cyan-400 mb-2">
                Personalized
              </div>
              <div className="text-gray-300 text-sm">Health Plan</div>
            </div>
          </div>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Our team of board-certified lifestyle medicine physicians is here to
            guide you through your health transformation journey with
            personalized, evidence-based care.
          </p>

          <div className="text-center">
            <div className="flex items-center justify-center gap-4 mb-4 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10">
              <Phone className="h-4 w-4" />
              <span className="font-medium">9687603795</span>
            </div>
            <div className="space-y-1 text-sm">
              <p>
                <strong>Consults:</strong> contact@lab2.life
              </p>
              <p>
                <strong>Programs:</strong> contact@lab2.life
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-50/50 to-teal-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-teal-100/50">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              Ready to Transform Your Health?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Don't wait for symptoms to worsen. Start your journey to better
              health today with our evidence-based programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/programs"
                className="px-10 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium text-lg shadow-xl flex items-center justify-center gap-2"
              >
                Explore Our Programs
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="/pay-now"
                className="px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full hover:from-blue-600 hover:to-blue-700 transition-all hover:scale-105 font-medium text-lg shadow-xl flex items-center justify-center gap-2"
              >
                <CreditCard className="h-5 w-5" />
                Pay Now
              </a>
              <a
                href="/assessments/metabolic-health"
                className="px-10 py-4 border-2 border-teal-200 bg-white/50 text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/70 transition-all font-medium text-lg shadow-lg"
              >
                Take Free Assessment
              </a>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
