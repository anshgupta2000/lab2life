"use client";

import {
  ArrowRight,
  Calendar,
  Clock,
  Users,
  MapPin,
  Star,
  CheckCircle,
} from "lucide-react";
import Soma from "../../components/Soma";
import PageHeader from "../../components/layout/PageHeader";
import PageFooter from "../../components/home/PageFooter";
import SocialShare from "../../components/SocialShare";
import MetaTags from "../../components/MetaTags";
import BrandName from "../../components/BrandName";

export default function WorkshopsPage() {
  const pageTitle =
    "Workshops - Lab2Life | Specialized Health & Wellness Sessions";
  const pageDescription =
    "Join our specialized workshops on breathwork, ACT therapy, mindful nutrition, and holistic wellness practices. Expert-led sessions for transformation.";
  const pageKeywords =
    "workshops, breathwork, ACT therapy, mindful nutrition, wellness workshops, Lab2Life events, health seminars";

  const workshops = [
    {
      title: "Brain Health: NeuroLifestyle Mastery",
      date: "To be announced",
      time: "10:00 AM - 1:00 PM",
      mode: "Hybrid",
      duration: "3 hours",
      capacity: "Limited to 20 participants",
      description:
        "Discover evidence-based strategies to optimize brain health, enhance cognitive function, and prevent neurodegenerative diseases through lifestyle medicine.",
      highlights: [
        "Neuroplasticity and brain optimization",
        "Brain-healthy nutrition strategies",
        "Cognitive exercises and mental training",
        "Sleep and brain health connection",
        "Stress management for neuroprotection",
        "Movement patterns for brain wellness",
      ],
      instructor: "Dr. Arundati Biswas and Dr. Shaifali Gupta",
      category: "Brain Health",
      color: "from-violet-100 to-purple-100",
      iconColor: "text-violet-600",
    },
    {
      title: "Breathwork Mastery",
      date: "To be announced",
      time: "10:00 AM - 12:00 PM",
      mode: "Online",
      duration: "2 hours",
      capacity: "Limited to 25 participants",
      description:
        "Master powerful breathwork techniques for stress regulation, anxiety management, and nervous system balance.",
      highlights: [
        "4-7-8 breathing technique",
        "Box breathing for focus",
        "Wim Hof method basics",
        "Breathwork for sleep optimization",
        "Live practice session",
      ],
      instructor: "Dr. Shaifali Gupta",
      category: "Stress Management",
      color: "from-sky-100 to-blue-100",
      iconColor: "text-sky-600",
    },
    {
      title: "Inflammation - The Silent Killer",
      date: "To be announced",
      time: "2:00 PM - 5:00 PM",
      mode: "Hybrid",
      duration: "3 hours",
      capacity: "Limited to 20 participants",
      description:
        "Discover the surprising link between chronic inflammation and fatigue, anxiety and other symptoms and how to manage it.",
      highlights: [
        "Understanding chronic inflammation markers",
        "Hidden inflammation triggers in daily life",
        "Anti-inflammatory nutrition strategies",
        "Lifestyle modifications for inflammation control",
        "Natural supplements and remedies",
      ],
      instructor: "Dr. Shaifali Gupta and Dr. Sumit Gupta",
      category: "Inflammation Management",
      color: "from-red-100 to-orange-100",
      iconColor: "text-red-600",
    },
    {
      title: "Mindful Nutrition Workshop",
      date: "To be announced",
      time: "11:00 AM - 1:00 PM",
      mode: "Online",
      duration: "2 hours",
      capacity: "Limited to 30 participants",
      description:
        "Transform your relationship with food through mindful eating practices and nutrition psychology.",
      highlights: [
        "Mindful eating fundamentals",
        "Emotional eating awareness",
        "Intuitive hunger recognition",
        "Meal planning strategies",
        "Interactive cooking demonstration",
      ],
      instructor: "Lab2Life Nutrition Team",
      category: "Nutrition",
      color: "from-green-100 to-emerald-100",
      iconColor: "text-green-600",
    },
    {
      title: "Stress & Sleep Optimization",
      date: "To be announced",
      time: "7:00 PM - 9:00 PM",
      mode: "Online",
      duration: "2 hours",
      capacity: "Limited to 25 participants",
      description:
        "Comprehensive workshop on stress management and sleep hygiene for optimal health and performance.",
      highlights: [
        "Circadian rhythm optimization",
        "Evening wind-down routines",
        "Stress-busting techniques",
        "Sleep environment setup",
        "Progressive muscle relaxation",
      ],
      instructor: "Dr. Shaifali Gupta",
      category: "Sleep & Recovery",
      color: "from-indigo-100 to-purple-100",
      iconColor: "text-indigo-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      <MetaTags
        title={pageTitle}
        description={pageDescription}
        keywords={pageKeywords}
        type="website"
      />

      <Soma />
      <PageHeader />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-200/30 to-teal-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-teal-200/20 to-cyan-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <BrandName
              size="large"
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-teal-500 to-cyan-500 tracking-wide"
            />
          </div>

          <div className="mb-8">
            <span className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-teal-100 border border-blue-200/50 text-blue-700 rounded-full text-sm font-medium shadow-sm">
              <Calendar className="h-4 w-4 mr-2" />
              Specialized Health & Wellness Workshops
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-8 leading-tight">
            Expert-Led
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-teal-500 to-cyan-500 font-medium">
              Workshops
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Join our specialized workshops designed to deepen your understanding
            and practice of holistic wellness, breathwork, ACT therapy, and
            mindful living.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/programs/reset-and-rise"
              className="px-10 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Explore Reset & Rise Program
            </a>
            <a
              href="#upcoming-workshops"
              className="px-10 py-4 border-2 border-teal-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/90 transition-all font-medium text-lg shadow-lg"
            >
              View Upcoming Workshops
            </a>
          </div>
        </div>
      </section>

      {/* Workshop Benefits */}
      <section className="py-20 bg-gradient-to-r from-cyan-50/30 via-teal-50/30 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-white/80 to-teal-50/50 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-teal-100/50">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-light text-gray-900 mb-6">
                Why Join Our Workshops?
              </h2>
              <p className="text-xl text-gray-600">
                Immersive learning experiences designed for lasting
                transformation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 w-fit mx-auto mb-6 shadow-sm">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Expert Instruction
                </h3>
                <p className="text-gray-600 text-sm">
                  Learn directly from our board-certified doctors and certified
                  practitioners with years of experience.
                </p>
              </div>

              <div className="text-center">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 w-fit mx-auto mb-6 shadow-sm">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Interactive Format
                </h3>
                <p className="text-gray-600 text-sm">
                  Hands-on practice sessions, live demonstrations, and
                  personalized guidance throughout the workshop.
                </p>
              </div>

              <div className="text-center">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 w-fit mx-auto mb-6 shadow-sm">
                  <Star className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Small Groups
                </h3>
                <p className="text-gray-600 text-sm">
                  Limited participants ensure personalized attention and
                  meaningful interactions with instructors.
                </p>
              </div>

              <div className="text-center">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 w-fit mx-auto mb-6 shadow-sm">
                  <MapPin className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Flexible Access
                </h3>
                <p className="text-gray-600 text-sm">
                  Choose from online, in-person, or hybrid workshops to fit your
                  schedule and preferences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Workshops */}
      <section
        id="upcoming-workshops"
        className="py-20 bg-gradient-to-br from-cyan-50/50 via-teal-50/50 to-blue-50/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-gray-900 mb-6">
              Upcoming Workshops
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join our next sessions and begin your transformation journey
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {workshops.map((workshop, index) => (
              <div
                key={index}
                className={`group bg-gradient-to-br ${workshop.color} backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]`}
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-3 rounded-2xl bg-white/60 backdrop-blur-sm ${workshop.iconColor} shadow-sm`}
                      >
                        <Calendar className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-600">
                          {workshop.category}
                        </div>
                        <div className="text-lg font-semibold text-gray-900">
                          {workshop.date}
                        </div>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                    {workshop.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {workshop.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{workshop.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{workshop.mode}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">{workshop.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Star className="h-4 w-4" />
                      <span className="text-sm">{workshop.instructor}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">
                      What You'll Learn:
                    </h4>
                    <ul className="space-y-2">
                      {workshop.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600 text-sm">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="w-full py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all font-semibold text-lg shadow-xl flex items-center justify-center gap-2 group-hover:scale-105">
                    Register Now
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Want to be notified about future workshops?
            </p>
            <a
              href="/get-in-touch"
              className="inline-flex items-center px-8 py-4 border-2 border-teal-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-teal-300 hover:bg-white/90 transition-all font-medium text-lg shadow-lg gap-2"
            >
              Join Our Mailing List
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 via-teal-900 to-cyan-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-4xl font-light mb-6">
            Ready to Deepen Your Practice?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join our workshops to accelerate your transformation journey with
            expert guidance and community support.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/programs/reset-and-rise"
              className="px-10 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full hover:from-teal-600 hover:to-cyan-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
            >
              Explore Reset & Rise Program
            </a>
            <a
              href="/get-in-touch"
              className="px-10 py-4 border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white rounded-full hover:border-white/50 hover:bg-white/20 transition-all font-medium text-lg"
            >
              Contact Us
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
