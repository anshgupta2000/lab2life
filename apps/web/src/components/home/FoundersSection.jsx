import {
  ArrowRight,
  Sparkles,
  Heart,
  Award,
  Stethoscope,
  GraduationCap,
  Shield,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

export default function FoundersSection() {
  return (
    <>
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      <section className="py-20 bg-gradient-to-br from-purple-50/40 to-pink-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Doctor Credentials Section - Updated for both founders */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200/50 text-purple-700 rounded-full text-base font-medium shadow-sm mb-4">
                <Heart className="h-4 w-4 mr-2" />
                Meet the Founders
              </div>
              <h2 className="text-4xl font-light text-gray-900 mb-4">
                Meet your founders
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                  <strong>Dr. Shaifali Gupta, MBBS (KEM), MD Pathology</strong>,
                  <strong> Board Certified Lifestyle Physician (USA)</strong>{" "}
                  weaves together scientific rigor with soulful wisdom. A
                  pathologist who decodes lab reports with precision, she
                  transforms numbers into narratives of healing. As a meditation
                  practitioner, and author of <em>Mind Sutra</em>, she bridges
                  ancient yogic wisdom with latest research. Through the pillars
                  of whole-food plant-based nutrition, yoga, and meditation, her
                  mission is simple yet profound: to show the world that chronic
                  disease can be reversed, and vibrant, lasting wellness is
                  within reach.
                </p>
                <p className="text-xl text-gray-700 leading-relaxed">
                  <strong>
                    Dr. Sumit Gupta, BDS, MDS, Dip., American Board of Oro
                    Facial Pain, Fellow, American Academy of Orofacial Pain
                  </strong>
                  , Founder & Editor in chief, Indian Orofacial Pain
                  Association, brings specialized expertise in diagnosing and
                  managing chronic head, face & neck pain conditions with
                  holistic approaches, complementing Lab2Life's comprehensive
                  wellness philosophy.
                </p>
              </div>
            </div>

            {/* Enhanced Doctor Cards - Both founders side by side */}
            <div className="flex justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl">
                {/* Dr. Shaifali Gupta */}
                <div className="text-center">
                  <div className="flex justify-center mb-6">
                    <img
                      src="https://ucarecdn.com/1591fd7b-5989-4cc5-b5b9-7ee359dfd503/-/format/auto/"
                      alt="Dr. Shaifali Gupta"
                      className="rounded-xl shadow-lg w-48 h-60 object-cover border-2 border-white/80"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      Dr. Shaifali Gupta
                    </h3>
                    <p className="text-purple-600 font-medium text-lg mb-4">
                      Founder & Lead Physician
                    </p>
                  </div>
                </div>

                {/* Dr. Sumit Gupta */}
                <div className="text-center">
                  <div className="flex justify-center mb-6">
                    <img
                      src="https://ucarecdn.com/bfd3b7d3-e6ff-433b-aee5-c596e3d9c699/-/format/auto/"
                      alt="Dr. Sumit Gupta"
                      className="rounded-xl shadow-lg w-48 h-60 object-cover border-2 border-white/80"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      Dr. Sumit Gupta
                    </h3>
                    <p className="text-orange-600 font-medium text-lg mb-4">
                      Co-Founder & Oro-Facial Pain Specialist
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Personal Introduction - More about the human side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-light text-gray-900 mb-6">
                Your Partners in Transformation
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Beyond medical degrees and certifications, our team brings
                genuine passion for helping you discover your healthiest, most
                vibrant self.
              </p>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                We understand that true wellness isn't just about lab numbers -
                it's about feeling energized, confident, and in control of your
                health journey.
              </p>

              {/* Enhanced Soma introduction */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-6 border-2 border-purple-100/50">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 animate-pulse">
                    <svg viewBox="0 0 60 60" className="w-12 h-12">
                      <path
                        d="M 20 20 C 12 15, 9 18, 7 23 C 6 28, 9 33, 15 34 C 18 34.5, 20 32, 23 29 C 24 25.5, 23 21, 20 20 Z"
                        fill="#A855F7"
                      />
                      <path
                        d="M 40 20 C 48 15, 51 18, 53 23 C 54 28, 51 33, 45 34 C 42 34.5, 40 32, 37 29 C 36 25.5, 37 21, 40 20 Z"
                        fill="#A855F7"
                      />
                      <ellipse cx="30" cy="30" rx="3" ry="15" fill="#7C3AED" />
                      <circle
                        cx="27"
                        cy="18"
                        r="2"
                        fill="#F59E0B"
                        className="animate-pulse"
                      />
                      <circle
                        cx="33"
                        cy="18"
                        r="2"
                        fill="#F59E0B"
                        className="animate-pulse"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-purple-500" />
                      Meet Soma - Your Wellness Companion
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Soma, our gentle butterfly guide, provides personalized
                      insights and encouragement throughout your health journey.
                      She's always nearby to offer wisdom and support as you
                      explore your transformation path.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                With decades of combined experience, we're here to guide,
                support, and celebrate every step of your wellness
                transformation.
              </p>
              <a
                href="/about-us"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-100 to-pink-100 text-gray-900 rounded-full hover:from-purple-200 hover:to-pink-200 transition-all font-semibold gap-2 border border-purple-200/50 text-lg"
              >
                Learn Our Story
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            {/* Redesigned right side with aesthetic abstract design */}
            <div className="relative h-96 lg:h-[500px]">
              {/* Main gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100/60 via-pink-100/60 to-orange-100/60 rounded-3xl"></div>

              {/* Layered gradient blobs */}
              <div className="absolute top-8 left-8 w-32 h-32 bg-gradient-to-br from-purple-300/40 to-pink-300/40 rounded-full blur-xl animate-pulse"></div>
              <div
                className="absolute bottom-12 right-12 w-40 h-40 bg-gradient-to-br from-cyan-300/30 to-blue-300/30 rounded-full blur-2xl animate-pulse"
                style={{ animationDelay: "2s" }}
              ></div>
              <div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-orange-300/50 to-pink-300/50 rounded-full blur-lg animate-pulse"
                style={{ animationDelay: "4s" }}
              ></div>

              {/* Floating geometric shapes */}
              <div className="absolute top-16 right-16">
                <div
                  className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 transform rotate-45 animate-bounce"
                  style={{ animationDelay: "1s", animationDuration: "3s" }}
                ></div>
              </div>
              <div className="absolute bottom-20 left-16">
                <div
                  className="w-4 h-4 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full animate-bounce"
                  style={{ animationDelay: "3s", animationDuration: "4s" }}
                ></div>
              </div>
              <div className="absolute top-1/3 right-8">
                <div
                  className="w-8 h-1 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full animate-pulse"
                  style={{ animationDelay: "2s" }}
                ></div>
              </div>

              {/* Central wellness symbols */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-8">
                  {/* Wellness icon cluster */}
                  <div className="flex items-center justify-center space-x-6">
                    <div className="p-4 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg animate-float">
                      <Heart className="h-8 w-8 text-pink-500" />
                    </div>
                    <div
                      className="p-4 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg animate-float"
                      style={{ animationDelay: "1s" }}
                    >
                      <Sparkles className="h-8 w-8 text-purple-500" />
                    </div>
                    <div
                      className="p-4 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg animate-float"
                      style={{ animationDelay: "2s" }}
                    >
                      <Shield className="h-8 w-8 text-cyan-500" />
                    </div>
                  </div>

                  {/* Inspirational text overlay */}
                  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl max-w-xs">
                    <p className="text-gray-700 text-sm font-medium italic">
                      "Your wellness journey is uniquely yours, and we're
                      honored to be your guides."
                    </p>
                  </div>
                </div>
              </div>

              {/* Subtle border glow */}
              <div className="absolute inset-0 rounded-3xl border border-white/40 shadow-2xl"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
