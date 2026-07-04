"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  ArrowLeft,
  Upload,
  FileText,
  Search,
  User,
  Menu,
  X,
  CheckCircle,
  AlertCircle,
  Heart,
  Brain,
  Shield,
} from "lucide-react";

export default function CheckLabReportPage() {
  const [reportFile, setReportFile] = useState(null);
  const [patientDetails, setPatientDetails] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showUploadSuccess, setShowUploadSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [caseId, setCaseId] = useState("");

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setReportFile(file);
      setShowUploadSuccess(true);
      setSubmitError("");
      setTimeout(() => setShowUploadSuccess(false), 3000);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPatientDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setSubmitError("");
    setSubmitMessage("");

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("name", patientDetails.name);
      formData.append("age", patientDetails.age);
      formData.append("email", patientDetails.email);
      formData.append("phone", patientDetails.phone);
      formData.append("reportFile", reportFile);

      const response = await fetch("/api/lab-report", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit lab report");
      }

      // Success
      setSubmitMessage(data.message);
      setCaseId(data.caseId);

      // Reset form
      setReportFile(null);
      setPatientDetails({
        name: "",
        age: "",
        email: "",
        phone: "",
      });
    } catch (error) {
      console.error("Error submitting lab report:", error);
      setSubmitError(
        error.message || "Failed to submit lab report. Please try again.",
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Clean Navigation - Consistent with other pages */}
      <nav className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <img
                  src="https://ucarecdn.com/a4cf2bbf-7323-4015-9f14-0cbb4af774df/-/format/auto/"
                  alt="Lab2Life - From Diagnostics to Healing"
                  className="h-12 w-auto"
                />
              </a>
            </div>

            {/* Center - Phone */}
            <div className="hidden md:flex items-center text-purple-700">
              <Phone className="h-4 w-4 mr-2" />
              <span className="font-medium">+91 9687603795</span>
            </div>

            {/* Right - Action Buttons */}
            <div className="flex items-center space-x-4">
              <a
                href="/get-in-touch"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-medium shadow-lg"
              >
                Book A Consult
              </a>
              <a
                href="/check-lab-report"
                className="bg-gradient-to-r from-orange-400 to-pink-400 text-white px-6 py-3 rounded-full hover:from-orange-500 hover:to-pink-500 transition-all duration-300 font-medium shadow-lg"
              >
                Upload Lab Report
              </a>
              <div className="hidden md:flex items-center space-x-3 ml-4">
                <Search className="h-5 w-5 text-purple-600 cursor-pointer hover:text-purple-800 transition-colors" />
                <a href="/login">
                  <User className="h-5 w-5 text-purple-600 cursor-pointer hover:text-purple-800 transition-colors" />
                </a>
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="h-5 w-5 text-purple-600 cursor-pointer hover:text-purple-800 transition-colors"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden h-5 w-5 text-purple-600 cursor-pointer hover:text-purple-800 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 bg-black bg-opacity-50"
            onClick={() => setMobileMenuOpen(false)}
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
                  <button onClick={() => setMobileMenuOpen(false)}>
                    <X className="h-6 w-6 text-purple-600" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Main Navigation */}
                  <div>
                    <div className="space-y-4">
                      <a
                        href="/"
                        className="flex items-center p-3 rounded-lg hover:bg-purple-50 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="font-medium text-purple-900 text-lg">
                          Home
                        </div>
                      </a>
                      <a
                        href="/about-us"
                        className="flex items-center p-3 rounded-lg hover:bg-purple-50 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="font-medium text-purple-900 text-lg">
                          About Us
                        </div>
                      </a>
                      <a
                        href="/programs"
                        className="flex items-center p-3 rounded-lg hover:bg-purple-50 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="font-medium text-purple-900 text-lg">
                          Our Programs
                        </div>
                      </a>
                      <a
                        href="/check-lab-report"
                        className="flex items-center p-3 rounded-lg hover:bg-purple-50 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="font-medium text-purple-900 text-lg">
                          Upload Lab Report
                        </div>
                      </a>
                      <a
                        href="/get-in-touch"
                        className="flex items-center p-3 rounded-lg hover:bg-purple-50 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="font-medium text-purple-900 text-lg">
                          Get in Touch
                        </div>
                      </a>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <div className="space-y-4">
                      <a
                        href="/get-in-touch"
                        className="block bg-gradient-to-r from-green-400 to-blue-400 text-white text-center py-3 px-6 rounded-full hover:from-green-500 hover:to-blue-500 transition-all duration-300 font-medium shadow-lg"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Book A Consult
                      </a>
                      <a
                        href="/login"
                        className="block border-2 border-purple-300 text-purple-700 text-center py-3 px-6 rounded-full hover:border-purple-400 hover:bg-purple-50 transition-colors font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Login / Register
                      </a>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <div className="flex items-center text-purple-600 mb-4">
                      <Phone className="h-4 w-4 mr-2" />
                      <span className="font-medium">+91 9687603795</span>
                    </div>
                    <div className="text-sm text-purple-600 space-y-1">
                      <p>
                        <strong>For Consults:</strong> contact@lab2.life
                      </p>
                      <p>
                        <strong>For Programs:</strong> contact@lab2.life
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <a
            href="/"
            className="inline-flex items-center text-purple-600 hover:text-purple-800 mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </a>
          <h1 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            Check Your{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-medium">
              Lab Report
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Upload your lab report and get personalized insights from our expert
            team. We'll analyze your results and provide lifestyle
            recommendations.
          </p>
        </div>

        {/* Success Message */}
        {submitMessage && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-3xl p-8 mb-8 text-center shadow-lg">
            <div className="inline-flex items-center justify-center bg-gradient-to-r from-green-400 to-emerald-400 rounded-full p-3 mb-4">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-green-900 mb-2">
              Report Submitted Successfully!
            </h3>
            <p className="text-green-800 mb-4">{submitMessage}</p>
            {caseId && (
              <div className="space-y-4">
                <p className="text-sm text-green-700">
                  Your case ID:{" "}
                  <span className="font-mono font-semibold bg-green-100 px-2 py-1 rounded">
                    {caseId}
                  </span>
                </p>
                <div className="bg-white rounded-xl p-6 mt-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Choose Your Next Step
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Your lab reports have been uploaded for free. Now choose how
                    you'd like to receive your analysis:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href={`/consultations?case_id=${caseId}`}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-colors shadow-lg"
                    >
                      Choose Consultation Package
                    </a>
                    <div className="text-center">
                      <p className="text-sm text-gray-500 mb-2">
                        Or wait for free basic analysis
                      </p>
                      <p className="text-xs text-gray-400">
                        Our team will contact you within 24-48 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Error Message */}
        {submitError && (
          <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-3xl p-8 mb-8 text-center shadow-lg">
            <div className="inline-flex items-center justify-center bg-gradient-to-r from-red-400 to-pink-400 rounded-full p-3 mb-4">
              <AlertCircle className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-red-900 mb-2">
              Submission Failed
            </h3>
            <p className="text-red-800">{submitError}</p>
          </div>
        )}

        {/* Upload Success Message */}
        {showUploadSuccess && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-3xl p-6 mb-8 text-center shadow-lg">
            <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full p-2 mb-3">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
            <p className="text-blue-800 font-medium">
              File uploaded successfully!
            </p>
          </div>
        )}

        {/* Lab Report Analysis Form */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 mb-16 shadow-xl border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* File Upload Section */}
            <div className="text-center">
              <h3 className="text-2xl font-light text-gray-800 mb-6">
                Upload Your Lab Report
              </h3>

              <div className="border-2 border-dashed border-purple-200 rounded-3xl p-12 hover:border-purple-300 transition-all duration-300 bg-gradient-to-br from-purple-25 to-pink-25">
                <input
                  type="file"
                  id="labReport"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="labReport" className="cursor-pointer">
                  <div className="flex flex-col items-center">
                    <div className="bg-gradient-to-r from-orange-400 to-pink-400 rounded-full p-4 mb-4 shadow-lg">
                      <Upload className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">
                      {reportFile
                        ? reportFile.name
                        : "Click to upload your report"}
                    </h4>
                    <p className="text-purple-600">
                      Supports PDF, JPG, PNG files up to 10MB
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Patient Details */}
            <div>
              <h3 className="text-2xl font-light text-gray-800 mb-6 text-center">
                Patient Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-purple-700 mb-3"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={patientDetails.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 rounded-xl border border-purple-200 focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    placeholder="Enter patient's full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="age"
                    className="block text-sm font-medium text-purple-700 mb-3"
                  >
                    Age *
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={patientDetails.age}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 rounded-xl border border-purple-200 focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    placeholder="Enter age"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-purple-700 mb-3"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={patientDetails.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 rounded-xl border border-purple-200 focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-purple-700 mb-3"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={patientDetails.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 rounded-xl border border-purple-200 focus:ring-2 focus:ring-purple-300 focus:border-transparent outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isAnalyzing || !reportFile}
                className="bg-gradient-to-r from-orange-400 to-pink-400 text-white py-4 px-12 rounded-full font-medium text-lg hover:from-orange-500 hover:to-pink-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center shadow-lg"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Analyzing Report...
                  </>
                ) : (
                  <>
                    <FileText className="h-5 w-5 mr-3" />
                    Analyze My Report
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* What You Get Section */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-12 mb-16 border border-white/20">
          <h3 className="text-2xl font-light text-gray-800 mb-8 text-center">
            What You'll Receive
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-green-400 to-emerald-400 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Detailed Analysis
              </h4>
              <p className="text-gray-600 text-sm">
                Comprehensive breakdown of your lab values with explanations
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Risk Assessment
              </h4>
              <p className="text-gray-600 text-sm">
                Identification of potential health risks and areas of concern
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-r from-orange-400 to-pink-400 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Lifestyle Plan
              </h4>
              <p className="text-gray-600 text-sm">
                Personalized recommendations for diet, exercise, and lifestyle
                changes
              </p>
            </div>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-3xl p-8 text-center shadow-lg">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-400 to-purple-400 rounded-full p-3 mb-4">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <h4 className="font-semibold text-blue-900 mb-3">
            Your Privacy is Protected
          </h4>
          <p className="text-blue-800 text-sm">
            All lab reports and personal information are encrypted and stored
            securely. We follow strict medical privacy standards and will never
            share your data without your explicit consent.
          </p>
        </div>
      </div>
    </div>
  );
}
