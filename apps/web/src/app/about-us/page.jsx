"use client";

import { useState } from "react";
import {
  Award,
  Stethoscope,
  Heart,
  Users,
  Star,
  Phone,
  Mail,
  MapPin,
  Calendar,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Target,
} from "lucide-react";
import Soma from "../../components/Soma";
import PageHeader from "../../components/layout/PageHeader";
import PageFooter from "../../components/home/PageFooter";
import BrandName from "../../components/BrandName";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      <Soma />
      <PageHeader />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-teal-200/30 to-cyan-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-teal-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* LAB2LIFE Branding */}
          <div className="mb-8">
            <BrandName
              size="large"
              className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 tracking-wide"
            />
          </div>

          <div className="mb-8">
            <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-100 to-cyan-100 border border-teal-200/50 text-teal-700 rounded-full text-base font-medium shadow-sm">
              <Stethoscope className="h-4 w-4 mr-2" />
              Board-Certified Lifestyle Medicine Team
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-8 leading-tight">
            About
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 font-medium">
              Lab2Life
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Transforming healthcare through the perfect fusion of advanced
            laboratory science and personalized lifestyle medicine.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium text-lg shadow-xl flex items-center justify-center gap-2"
            >
              Book A Consult
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="/programs"
              className="px-8 py-4 border-2 border-teal-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/90 transition-all font-medium text-lg shadow-lg"
            >
              Our Programs
            </a>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50/30 via-teal-50/30 to-cyan-50/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-white/80 to-teal-50/50 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-teal-100/50">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-light text-gray-900 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Lab2Life was born from a simple truth: true health is not
                  defined by lab reports, but by how we live. At Lab2Life, we
                  use diagnostics as a doorway, but our mission goes
                  deeper—empowering people with Lifestyle Medicine to prevent
                  and reverse chronic disease, and to reclaim a life of
                  vitality, resilience, and joy.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="bg-gradient-to-br from-teal-100 via-cyan-100 to-blue-100 rounded-3xl p-8 shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/6823568/pexels-photo-6823568.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&dpr=2"
                    alt="Lab2Life Mission"
                    className="rounded-2xl shadow-lg w-80 h-96 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50/50 via-teal-50/50 to-blue-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-2xl text-gray-600">
              Leading Pathologists, Lifestyle Medicine Physicians & Specialists
            </p>
          </div>

          {/* All Doctors Layout */}
          <div className="space-y-8">
            {/* First Row - Dr. Shaifali Gupta and Dr. Sumit Gupta */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Dr. Shaifali Gupta */}
              <div className="bg-gradient-to-br from-teal-100 via-cyan-100 to-teal-50 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500">
                <div className="p-8">
                  <div className="flex justify-center mb-6">
                    <img
                      src="https://ucarecdn.com/1591fd7b-5989-4cc5-b5b9-7ee359dfd503/-/format/auto/"
                      alt="Dr. Shaifali Gupta - Co-Founder & Visionary in Lifestyle Transformation"
                      className="rounded-2xl shadow-lg w-48 h-64 object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-3xl font-medium text-gray-900 mb-2">
                      Dr. Shaifali Gupta
                    </h3>
                    <p className="text-xl text-teal-600 font-medium mb-4">
                      Founder, Pathologist & Lifestyle Medicine Physician
                    </p>

                    {/* Enhanced credentials with certificate */}
                    <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 shadow-sm mb-4">
                      <p className="text-gray-600 text-base leading-relaxed font-semibold mb-3">
                        <strong>
                          MD Pathology, Dip. IBLM, Int. Board certified
                          Lifestyle Medicine Physician
                        </strong>
                      </p>

                      {/* Certificate showcase */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200/50">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <p className="text-green-700 font-semibold text-sm">
                            IBLM Certified Diplomate
                          </p>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <p className="text-green-600 text-xs">
                          International Board of Lifestyle Medicine
                        </p>
                        <p className="text-green-600 text-xs">
                          Certificate #0004834 | Valid: 2023-2033
                        </p>

                        {/* Certificate image */}
                        <div className="mt-3">
                          <img
                            src="https://ucarecdn.com/a0c1e0b7-781c-4807-bf3c-ca4efef82f03/-/format/auto/"
                            alt="Dr. Shaifali Gupta's International Board of Lifestyle Medicine Certificate"
                            className="w-full h-auto rounded-md shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() =>
                              window.open(
                                "https://ucarecdn.com/a0c1e0b7-781c-4807-bf3c-ca4efef82f03/-/format/auto/",
                                "_blank",
                              )
                            }
                            title="Click to view full certificate"
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 text-base leading-relaxed">
                      <strong>Dr. Shaifali Gupta</strong>, is a board-certified
                      Lifestyle Medicine physician and pathologist driven by a
                      deep passion for empowering people to reverse disease and
                      reclaim vibrant health. She weaves the art of mindful
                      living with the science of healing, guiding every client
                      from diagnosis to true transformation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dr. Sumit Gupta */}
              <div className="bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-50 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500">
                <div className="p-8">
                  <div className="flex justify-center mb-6">
                    <img
                      src="https://ucarecdn.com/bfd3b7d3-e6ff-433b-aee5-c596e3d9c699/-/format/auto/"
                      alt="Dr. Sumit Gupta - Oro-Facial Pain Specialist"
                      className="rounded-2xl shadow-lg w-48 h-64 object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-3xl font-medium text-gray-900 mb-2">
                      Dr. Sumit Gupta
                    </h3>
                    <p className="text-xl text-orange-600 font-medium mb-4">
                      Oro-Facial Pain Specialist
                    </p>

                    {/* Enhanced credentials with certificate */}
                    <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 shadow-sm mb-4">
                      <p className="text-gray-600 text-base leading-relaxed font-semibold mb-3">
                        <strong>
                          BDS, MDS, Dip., American Board of Oro Facial Pain,
                          Fellow, American Academy of Orofacial Pain, Founder &
                          Editor in chief, Indian Orofacial Pain Association
                        </strong>
                      </p>

                      {/* Certificate showcase */}
                      <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-3 border border-orange-200/50">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                          <p className="text-orange-700 font-semibold text-sm">
                            Board Certified Specialist
                          </p>
                          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        </div>
                        <p className="text-orange-600 text-xs">
                          American Board of Orofacial Pain
                        </p>

                        {/* Certificate image */}
                        <div className="mt-3">
                          <img
                            src="https://ucarecdn.com/4046bd9b-bf1b-4c86-9743-bca1b48c5521/-/format/auto/"
                            alt="Dr. Sumit Gupta's Board Certification"
                            className="w-full h-auto rounded-md shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() =>
                              window.open(
                                "https://ucarecdn.com/4046bd9b-bf1b-4c86-9743-bca1b48c5521/-/format/auto/",
                                "_blank",
                              )
                            }
                            title="Click to view full certificate"
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-6 text-base leading-relaxed">
                      Dr. Sumit Gupta is a Board certified Oro-facial pain
                      specialist with expertise in diagnosing and managing
                      chronic head, face & neck pain conditions with holistic
                      approaches.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Second Row - Dr. Meghna Varma and Dr. Pravina Kale */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Dr. Meghna Varma */}
              <div className="bg-gradient-to-br from-teal-100 via-cyan-100 to-blue-50 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500">
                <div className="p-8">
                  <div className="flex justify-center mb-6">
                    <img
                      src="https://ucarecdn.com/4e15ccaa-f555-44ea-a376-391d15bc33b8/-/format/auto/"
                      alt="Dr. Meghna Varma - Holistic Psychiatrist"
                      className="rounded-2xl shadow-lg w-48 h-64 object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-3xl font-medium text-gray-900 mb-2">
                      Dr. Meghna Varma
                    </h3>
                    <p className="text-xl text-teal-600 font-medium mb-4">
                      Holistic Psychiatrist
                    </p>
                    <p className="text-gray-600 mb-4 text-base leading-relaxed bg-white/60 backdrop-blur-sm rounded-lg p-3 shadow-sm">
                      <strong>MBBS, MS, PGDMH, MBA</strong>
                    </p>
                    <p className="text-gray-600 mb-6 text-base leading-relaxed">
                      Dr. Meghna Varma is a holistic psychiatrist who integrates
                      traditional psychiatric approaches with holistic wellness
                      practices, providing comprehensive mental health care that
                      addresses both mind and body.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dr. Pravina Kale */}
              <div className="bg-gradient-to-br from-blue-100 via-cyan-100 to-green-50 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500">
                <div className="p-8">
                  <div className="flex justify-center mb-6">
                    <img
                      src="https://ucarecdn.com/87fd57ca-5361-4458-ab0a-d5b5e63d3d0a/-/format/auto/Dr"
                      alt="Dr. Pravina Kale - Co-Founder & Architect of Holistic Health Journeys"
                      className="rounded-2xl shadow-lg w-48 h-64 object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-3xl font-medium text-gray-900 mb-2">
                      Dr. Pravina Kale
                    </h3>
                    <p className="text-xl text-blue-600 font-medium mb-4">
                      Pathologist & Lifestyle Medicine Physician
                    </p>

                    {/* Enhanced credentials with certificate */}
                    <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 shadow-sm mb-4">
                      <p className="text-gray-600 text-base leading-relaxed font-semibold mb-3">
                        <strong>
                          MD Pathology, Dip. IBLM, Int. Board certified
                          Lifestyle Medicine Physician
                        </strong>
                      </p>

                      {/* Certificate showcase */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200/50">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <p className="text-green-700 font-semibold text-sm">
                            IBLM Certified Diplomate
                          </p>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <p className="text-green-600 text-xs">
                          International Board of Lifestyle Medicine
                        </p>
                        <p className="text-green-600 text-xs">
                          Certificate #0004824 | Valid: 2023-2033
                        </p>

                        {/* Certificate image */}
                        <div className="mt-3">
                          <img
                            src="https://ucarecdn.com/6d33cea9-858f-41aa-af3a-d54f3091c677/-/format/auto/"
                            alt="Dr. Pravina Kale's International Board of Lifestyle Medicine Certificate"
                            className="w-full h-auto rounded-md shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() =>
                              window.open(
                                "https://ucarecdn.com/6d33cea9-858f-41aa-af3a-d54f3091c677/-/format/auto/",
                                "_blank",
                              )
                            }
                            title="Click to view full certificate"
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 text-base leading-relaxed">
                      <strong>Dr. Pravina Kale</strong>, is a dedicated
                      Lifestyle Medicine physician and wellness mentor committed
                      to helping individuals embrace holistic health with
                      confidence and joy. She combines compassionate care with
                      practical, science-backed strategies, guiding clients to
                      achieve sustainable lifestyle transformation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-r from-teal-50/50 to-cyan-50/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-light text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-rose-100 to-pink-100 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 text-center hover:shadow-2xl transition-all duration-500">
              <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm w-fit mx-auto mb-6 shadow-sm">
                <Heart className="h-8 w-8 text-rose-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Compassionate Care
              </h3>
              <p className="text-gray-600">
                Every individual's health journey is unique. We provide
                personalized care with empathy and understanding.
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-100 to-cyan-100 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 text-center hover:shadow-2xl transition-all duration-500">
              <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm w-fit mx-auto mb-6 shadow-sm">
                <Stethoscope className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Scientific Excellence
              </h3>
              <p className="text-gray-600">
                Evidence-based approaches backed by the latest research in
                laboratory medicine and lifestyle interventions.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 text-center hover:shadow-2xl transition-all duration-500">
              <div className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm w-fit mx-auto mb-6 shadow-sm">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Holistic Approach
              </h3>
              <p className="text-gray-600">
                We address the whole person – mind, body, and lifestyle – not
                just isolated symptoms or numbers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-teal-900 to-cyan-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-12 text-center border border-white/10">
            <Target className="h-16 w-16 text-teal-400 mx-auto mb-8" />
            <h2 className="text-4xl font-light mb-6">Our Vision</h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              To create a world where every person has access to personalized,
              preventive healthcare that empowers them to live their healthiest,
              most vibrant life through the intelligent integration of
              laboratory insights and lifestyle medicine.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-green-50/30 via-blue-50/30 to-teal-50/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-white/80 to-green-50/50 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-green-100/50">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-light text-gray-900 mb-4">
                Our Impact
              </h2>
              <p className="text-xl text-gray-600">
                Making a difference, one life at a time
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-green-100/50">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 mb-2">
                  3
                </div>
                <div className="text-gray-600">Board-Certified Physicians</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-green-100/50">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500 mb-2">
                  9
                </div>
                <div className="text-gray-600">Signature Programs</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-green-100/50">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 mb-2">
                  100%
                </div>
                <div className="text-gray-600">Evidence-Based</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-50/50 to-cyan-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-teal-100/50">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              Ready to Start Your Healing Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Start your journey to optimal health with our personalized
              approach to lifestyle medicine guided by board-certified
              physicians.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="/get-in-touch"
                className="px-10 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
              >
                Book A Consultation
              </a>
              <a
                href="/programs"
                className="px-10 py-4 border-2 border-teal-200 bg-white/50 text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/70 transition-all font-medium text-lg shadow-lg"
              >
                Explore Our Programs
              </a>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
