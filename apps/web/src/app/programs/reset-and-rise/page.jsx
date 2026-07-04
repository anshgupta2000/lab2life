"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle,
  Star,
  Clock,
  Users,
  Award,
  Calendar,
  Phone,
  MessageCircle,
  Heart,
  Wind,
  Atom,
  Sparkles,
  Target,
  Book,
  Zap,
  Shield,
  ExternalLink,
} from "lucide-react";
import Soma from "../../../components/Soma";
import PageHeader from "../../../components/layout/PageHeader";
import PageFooter from "../../../components/home/PageFooter";
import SocialShare from "../../../components/SocialShare";
import MetaTags from "../../../components/MetaTags";
import BrandName from "../../../components/BrandName";

export default function ResetAndRisePage() {
  const [selectedPackage, setSelectedPackage] = useState("3-month");
  const [hoveredPillar, setHoveredPillar] = useState(null);

  const pageTitle =
    "Reset & Rise - Flagship Program | Lab2Life Lifestyle Medicine";
  const pageDescription =
    "Reset Body, Breath, Biology, and Belief. Our flagship 3-month transformation program combining ACT therapy, lifestyle medicine, and integrative practices for lasting change.";
  const pageKeywords =
    "reset and rise, flagship program, ACT therapy, lifestyle medicine, transformation program, wellness program, holistic healing";

  const pillars = [
    {
      id: "body",
      title: "Reset Body",
      icon: Heart,
      color: "from-teal-400 to-teal-600",
      description:
        "Heal physical ailments through lifestyle medicine interventions, nutrition optimization, and movement therapy.",
    },
    {
      id: "breath",
      title: "Reset Breath",
      icon: Wind,
      color: "from-sky-400 to-sky-600",
      description:
        "Master breathwork techniques for stress regulation, anxiety management, and nervous system balance.",
    },
    {
      id: "biology",
      title: "Reset Biology",
      icon: Atom,
      color: "from-emerald-400 to-emerald-600",
      description:
        "Optimize biomarkers through evidence-based interventions for metabolic health and longevity.",
    },
    {
      id: "belief",
      title: "Reset Belief",
      icon: Sparkles,
      color: "from-purple-400 to-purple-600",
      description:
        "Transform limiting beliefs through ACT therapy and cognitive restructuring for lasting mindset shifts.",
    },
  ];

  const packages = [
    {
      id: "1-month",
      title: "1-Month Reset",
      price: "₹15,000",
      duration: "4 weeks",
      isRecommended: false,
      features: [
        "1 comprehensive consultation (90 minutes)",
        "3 follow-up review calls (30 minutes each)",
        "Personalized lifestyle prescription",
        "ACT therapy introduction",
        "Breath reset practice training",
        "Digital Reset Journal",
        "Email/chat support",
        "Progress tracking tools",
      ],
      timeline: [
        { week: "Week 1", activity: "Long consultation + Plan creation" },
        { week: "Week 2", activity: "Review call + Progress assessment" },
        { week: "Week 3", activity: "Mid-program review + Adjustments" },
        { week: "Week 4", activity: "Final review + Next steps" },
      ],
    },
    {
      id: "3-month",
      title: "3-Month Rise Journey",
      price: "₹30,000",
      duration: "12 weeks",
      isRecommended: true,
      originalPrice: "₹45,000",
      features: [
        "Everything in 1-Month Reset",
        "6 additional ACT therapy sessions",
        "Supplement guidance (if applicable)",
        "Monthly expert triage sessions",
        "Advanced metrics tracking",
        "Optional ACT workshops access",
        "Extended journal & reinforcement",
        "24/7 WhatsApp support",
        "Progress labs interpretation",
        "Maintenance plan creation",
      ],
      timeline: [
        { week: "Month 1", activity: "Foundation building + Assessment" },
        { week: "Month 2", activity: "Deep work + ACT sessions" },
        { week: "Month 3", activity: "Integration + Maintenance planning" },
      ],
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      result: "BP from 150/95 → 120/80 in 12 weeks",
      quote:
        "The Reset & Rise program transformed not just my blood pressure, but my entire relationship with stress and health.",
      image: "https://ucarecdn.com/placeholder/testimonial1.jpg",
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi",
      result: "Lost 18kg, HbA1c from 8.2 → 6.1",
      quote:
        "The holistic approach addressing both my diabetes and anxiety was exactly what I needed. Life-changing!",
      image: "https://ucarecdn.com/placeholder/testimonial2.jpg",
    },
    {
      name: "Anita Verma",
      location: "Bangalore",
      result: "Chronic pain reduced by 80%",
      quote:
        "ACT therapy combined with lifestyle changes helped me break free from chronic pain that I'd suffered with for years.",
      image: "https://ucarecdn.com/placeholder/testimonial3.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-purple-50 to-orange-50">
      <MetaTags
        title={pageTitle}
        description={pageDescription}
        keywords={pageKeywords}
        type="website"
      />

      <Soma />
      <PageHeader />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-teal-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-200/20 to-orange-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Flagship Badge */}
          <div className="mb-8">
            <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-100 to-purple-100 border border-teal-200/50 text-teal-700 rounded-full text-lg font-semibold shadow-sm">
              <Star className="h-5 w-5 mr-2 text-yellow-500 fill-current" />
              Flagship Program
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-light text-gray-900 mb-8 leading-tight">
            Reset. Rise.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-purple-500 to-orange-500 font-medium">
              Reclaim Your Best Self.
            </span>
          </h1>

          <p className="text-2xl text-teal-600 mb-6 font-light italic">
            Heal the body, calm the breath, balance biology, align beliefs—rise
            beyond.
          </p>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            A guided journey to heal your body, calm your breath, balance your
            biology, and align your beliefs—so you can rise into your best life.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a
              href="#packages"
              className="px-12 py-4 bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-full hover:from-teal-600 hover:to-purple-600 transition-all hover:scale-105 font-semibold text-lg shadow-xl flex items-center justify-center gap-2"
            >
              Book Your Reset
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#packages"
              className="px-12 py-4 border-2 border-teal-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/90 transition-all font-semibold text-lg shadow-lg"
            >
              See Packages & Pricing
            </a>
          </div>

          {/* Still exploring link */}
          <div className="text-center">
            <p className="text-gray-600 mb-2">Still exploring?</p>
            <a
              href="/programs/blood-report"
              className="text-teal-600 hover:text-teal-700 font-medium underline decoration-teal-300 underline-offset-4"
            >
              Decode Your Blood Report is ideal for healthy individuals →
            </a>
          </div>
        </div>
      </section>

      {/* Signature Model - Interactive */}
      <section className="py-20 bg-gradient-to-r from-teal-50/30 via-purple-50/30 to-orange-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              Our Signature 4-Pillar Model
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Reset Body • Reset Breath • Reset Biology • Reset Belief
            </p>
          </div>

          <div className="relative">
            {/* Central RISE circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-32 h-32 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
                <div className="text-center">
                  <div className="text-white font-bold text-2xl">RISE</div>
                  <div className="text-white/90 text-xs">Transform</div>
                </div>
              </div>
            </div>

            {/* Pillars in a circle */}
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-16">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.id}
                  className="relative group cursor-pointer"
                  onMouseEnter={() => setHoveredPillar(pillar.id)}
                  onMouseLeave={() => setHoveredPillar(null)}
                >
                  <div
                    className={`
                    bg-gradient-to-br ${pillar.color} rounded-3xl p-8 shadow-xl border border-white/50 
                    transition-all duration-500 hover:scale-105 hover:shadow-2xl
                    ${hoveredPillar === pillar.id ? "scale-105 shadow-2xl" : ""}
                  `}
                  >
                    <div className="text-center">
                      <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm w-fit mx-auto mb-4 shadow-sm">
                        <pillar.icon className="h-8 w-8 text-gray-700" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {pillar.title}
                      </h3>
                      <div
                        className={`
                        text-white/90 text-sm leading-relaxed transition-all duration-300
                        ${hoveredPillar === pillar.id ? "opacity-100 max-h-32" : "opacity-70 max-h-16 overflow-hidden"}
                      `}
                      >
                        {pillar.description}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Packages & Pricing */}
      <section
        id="packages"
        className="py-20 bg-gradient-to-br from-white/50 via-purple-50/30 to-teal-50/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              Choose Your Transformation Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Flexible packages designed to meet you where you are in your
              healing journey
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`
                  relative bg-gradient-to-br from-white/80 to-gray-50/50 backdrop-blur-sm rounded-3xl p-8 shadow-xl border transition-all duration-300 hover:scale-[1.02]
                  ${pkg.isRecommended ? "border-teal-300 shadow-2xl scale-[1.02]" : "border-gray-200/50"}
                `}
              >
                {pkg.isRecommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2">
                      <Star className="h-4 w-4 fill-current" />
                      Recommended
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    {pkg.title}
                  </h3>
                  <div className="flex items-center justify-center gap-3 mb-4">
                    {pkg.originalPrice && (
                      <span className="text-xl text-gray-400 line-through">
                        {pkg.originalPrice}
                      </span>
                    )}
                    <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-purple-600">
                      {pkg.price}
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {pkg.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-teal-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Timeline for selected package */}
                {selectedPackage === pkg.id && (
                  <div className="mb-8 p-6 bg-teal-50/50 rounded-2xl">
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Program Timeline
                    </h4>
                    <div className="space-y-3">
                      {pkg.timeline.map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                          <span className="font-medium text-teal-700">
                            {item.week}:
                          </span>
                          <span className="text-gray-600">{item.activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`
                    w-full py-4 rounded-full font-semibold text-lg transition-all shadow-lg flex items-center justify-center gap-2
                    ${
                      pkg.isRecommended
                        ? "bg-gradient-to-r from-teal-500 to-purple-500 text-white hover:from-teal-600 hover:to-purple-600 hover:scale-105"
                        : "bg-white/70 text-gray-700 border-2 border-teal-200 hover:bg-white/90 hover:border-teal-300"
                    }
                  `}
                >
                  {selectedPackage === pkg.id
                    ? "Selected Package"
                    : "Select Package"}
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/get-in-touch"
              className="inline-flex items-center px-12 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full hover:from-orange-600 hover:to-pink-600 transition-all hover:scale-105 font-semibold text-lg shadow-xl gap-2"
            >
              Book Your Reset Session Now
              <Calendar className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-r from-orange-50/30 via-pink-50/30 to-purple-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              Transformation Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real results from real people who chose to Reset & Rise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/80 to-orange-50/50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-orange-100/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-lg font-semibold text-orange-600 mb-2">
                    {testimonial.result}
                  </div>
                </div>
                <blockquote className="text-gray-700 text-center italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="text-center">
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              * Results may vary. Consult with healthcare providers for
              personalized medical advice.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-teal-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-r from-teal-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-orange-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-5xl font-light mb-6">Ready to Reset & Rise?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Your transformation journey begins with a single decision. Take the
            first step towards healing your body, calming your breath, balancing
            your biology, and aligning your beliefs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/get-in-touch"
              className="px-12 py-4 bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-full hover:from-teal-600 hover:to-purple-600 transition-all hover:scale-105 font-semibold text-lg shadow-xl flex items-center justify-center gap-2"
            >
              Book Your Reset Session Now
              <Calendar className="h-5 w-5" />
            </a>
            <a
              href="/programs"
              className="px-12 py-4 border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white rounded-full hover:border-white/50 hover:bg-white/20 transition-all font-semibold text-lg"
            >
              Explore Other Programs
            </a>
          </div>
        </div>
      </section>

      {/* Social Share - Floating */}
      <div className="fixed bottom-6 right-6 z-40">
        <SocialShare
          title={pageTitle}
          description={pageDescription}
          size="small"
          className="shadow-2xl"
        />
      </div>

      <PageFooter />
    </div>
  );
}
