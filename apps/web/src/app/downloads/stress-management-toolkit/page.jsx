"use client";

import {
  ArrowLeft,
  Brain,
  Heart,
  Leaf,
  Clock,
  Shield,
  Download,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

export default function StressManagementToolkitPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <section className="pt-16 pb-12 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-200/30 to-indigo-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <a
            href="/resources"
            className="inline-flex items-center px-6 py-3 bg-white/60 backdrop-blur-sm border border-blue-200/50 text-blue-700 rounded-full text-sm font-medium shadow-sm hover:bg-white/80 transition-all mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Resources
          </a>

          <div className="text-center mb-12">
            <div className="bg-gradient-to-r from-blue-100 to-indigo-100 backdrop-blur-sm rounded-2xl p-4 w-fit mx-auto mb-6 shadow-lg">
              <Brain className="h-12 w-12 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
              Stress Management
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 font-medium">
                Toolkit
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Evidence-based techniques for managing stress and anxiety to
              improve your overall health and wellbeing.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full hover:from-blue-600 hover:to-indigo-600 transition-all hover:scale-105 font-medium text-lg shadow-xl flex items-center gap-2 mx-auto">
              <Download className="h-5 w-5" />
              Download Toolkit
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="space-y-12">
          {/* Introduction */}
          <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-blue-100/50">
            <h2 className="text-3xl font-light text-gray-900 mb-6 flex items-center gap-3">
              <div className="bg-gradient-to-r from-red-100 to-pink-100 p-3 rounded-full">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
              Understanding Stress and Health
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Chronic stress doesn't just affect your mental health—it has
              profound impacts on your physical wellbeing, immune system,
              digestive health, and even your lab values. Learning to manage
              stress effectively is crucial for optimal health.
            </p>
            <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-2xl border border-red-200/50">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                How Stress Affects Your Body
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Cortisol levels:</strong> Chronic stress elevates
                      cortisol, affecting blood sugar and inflammation
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Immune function:</strong> Prolonged stress weakens
                      immune response
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Digestive health:</strong> Stress disrupts gut
                      health and nutrient absorption
                    </div>
                  </li>
                </ul>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Sleep quality:</strong> Stress hormones interfere
                      with restorative sleep
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong>Blood pressure:</strong> Chronic stress
                      contributes to cardiovascular issues
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Breathing Techniques */}
          <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-blue-100/50">
            <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
              <div className="bg-gradient-to-r from-teal-100 to-blue-100 p-3 rounded-full">
                <Leaf className="h-6 w-6 text-teal-600" />
              </div>
              Breathing Techniques
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200/50">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  4-7-8 Breathing
                </h3>
                <p className="text-gray-700 mb-4">
                  Perfect for reducing anxiety and improving sleep
                </p>
                <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl mb-4">
                  <ol className="text-gray-700 space-y-2 list-decimal list-inside">
                    <li>Exhale completely through your mouth</li>
                    <li>
                      Close your mouth and inhale through nose for 4 counts
                    </li>
                    <li>Hold your breath for 7 counts</li>
                    <li>Exhale through mouth for 8 counts</li>
                    <li>Repeat 3-4 cycles</li>
                  </ol>
                </div>
                <p className="text-gray-600 text-sm">
                  <strong>Best for:</strong> Bedtime, anxiety relief
                </p>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-2xl border border-green-200/50">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Box Breathing
                </h3>
                <p className="text-gray-700 mb-4">
                  Great for focus and calm energy throughout the day
                </p>
                <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl mb-4">
                  <ol className="text-gray-700 space-y-2 list-decimal list-inside">
                    <li>Inhale for 4 counts</li>
                    <li>Hold for 4 counts</li>
                    <li>Exhale for 4 counts</li>
                    <li>Hold empty for 4 counts</li>
                    <li>Repeat for 5-10 cycles</li>
                  </ol>
                </div>
                <p className="text-gray-600 text-sm">
                  <strong>Best for:</strong> Work breaks, before meetings
                </p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200/50">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Coherent Breathing
                </h3>
                <p className="text-gray-700 mb-4">
                  Balances your nervous system
                </p>
                <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl mb-4">
                  <ol className="text-gray-700 space-y-2 list-decimal list-inside">
                    <li>Inhale slowly for 5 counts</li>
                    <li>Exhale slowly for 5 counts</li>
                    <li>Continue for 5-20 minutes</li>
                    <li>Keep the rhythm steady and comfortable</li>
                  </ol>
                </div>
                <p className="text-gray-600 text-sm">
                  <strong>Best for:</strong> Daily practice, stress prevention
                </p>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-2xl border border-orange-200/50">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Belly Breathing
                </h3>
                <p className="text-gray-700 mb-4">
                  Activates the relaxation response
                </p>
                <div className="bg-white/60 backdrop-blur-sm p-4 rounded-xl mb-4">
                  <ol className="text-gray-700 space-y-2 list-decimal list-inside">
                    <li>Place one hand on chest, one on belly</li>
                    <li>Breathe in slowly through nose, expanding belly</li>
                    <li>Chest should remain relatively still</li>
                    <li>Exhale slowly through mouth</li>
                    <li>Practice for 5-10 minutes</li>
                  </ol>
                </div>
                <p className="text-gray-600 text-sm">
                  <strong>Best for:</strong> Beginners, general relaxation
                </p>
              </div>
            </div>
          </section>

          {/* Mindfulness Practices */}
          <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-blue-100/50">
            <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
              <div className="bg-gradient-to-r from-indigo-100 to-purple-100 p-3 rounded-full">
                <Brain className="h-6 w-6 text-indigo-600" />
              </div>
              Mindfulness & Meditation
            </h2>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-200/50 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                5-Minute Morning Mindfulness
              </h3>
              <div className="grid md:grid-cols-5 gap-4">
                {[
                  {
                    minute: 1,
                    task: "Sit comfortably and focus on your breath",
                  },
                  {
                    minute: 2,
                    task: "Notice physical sensations in your body",
                  },
                  { minute: 3, task: "Observe your thoughts without judgment" },
                  { minute: 4, task: "Set a positive intention for the day" },
                  { minute: 5, task: "Express gratitude for three things" },
                ].map((item) => (
                  <div
                    key={item.minute}
                    className="bg-white/60 backdrop-blur-sm p-4 rounded-xl text-center"
                  >
                    <div className="bg-indigo-100 text-indigo-600 rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 font-semibold">
                      {item.minute}
                    </div>
                    <p className="text-gray-700 text-sm">{item.task}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200/50">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Body Scan Meditation
                </h3>
                <p className="text-gray-700 text-sm mb-4">
                  15-20 minutes for deep relaxation
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    Start at the top of your head
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    Slowly move attention down your body
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    Notice tension and consciously relax
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    End at your toes
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-blue-500" />
                    Perfect for bedtime
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200/50">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Walking Meditation
                </h3>
                <p className="text-gray-700 text-sm mb-4">
                  Combine movement with mindfulness
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Walk slowly and deliberately
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Focus on each step
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Notice your surroundings
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Breathe naturally
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Great for outdoor time
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* STOP Technique */}
          <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-blue-100/50">
            <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-3 rounded-full">
                <Shield className="h-6 w-6 text-amber-600" />
              </div>
              The STOP Technique
            </h2>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-200/50 mb-6">
              <p className="text-gray-700 mb-6 text-lg text-center">
                Use this when you notice stress building up
              </p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-r from-red-100 to-pink-100 p-6 rounded-2xl text-center border border-red-200/50">
                  <h4 className="font-bold text-gray-900 mb-3 text-xl">
                    S - STOP
                  </h4>
                  <p className="text-gray-700">Pause what you're doing</p>
                </div>
                <div className="bg-gradient-to-r from-yellow-100 to-amber-100 p-6 rounded-2xl text-center border border-yellow-200/50">
                  <h4 className="font-bold text-gray-900 mb-3 text-xl">
                    T - TAKE A BREATH
                  </h4>
                  <p className="text-gray-700">Deep, mindful breathing</p>
                </div>
                <div className="bg-gradient-to-r from-blue-100 to-cyan-100 p-6 rounded-2xl text-center border border-blue-200/50">
                  <h4 className="font-bold text-gray-900 mb-3 text-xl">
                    O - OBSERVE
                  </h4>
                  <p className="text-gray-700">Notice thoughts and feelings</p>
                </div>
                <div className="bg-gradient-to-r from-green-100 to-teal-100 p-6 rounded-2xl text-center border border-green-200/50">
                  <h4 className="font-bold text-gray-900 mb-3 text-xl">
                    P - PROCEED
                  </h4>
                  <p className="text-gray-700">Choose mindful response</p>
                </div>
              </div>
            </div>
          </section>

          {/* Emergency Stress Plan */}
          <section className="bg-gradient-to-r from-red-50 to-pink-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-red-200/50">
            <h2 className="text-3xl font-light text-gray-900 mb-8 flex items-center gap-3">
              <div className="bg-gradient-to-r from-red-100 to-pink-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              Emergency Stress Action Plan
            </h2>

            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
                When Stress Feels Overwhelming
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 text-lg flex items-center gap-2">
                    <Clock className="h-5 w-5 text-red-600" />
                    Immediate (0-5 minutes):
                  </h4>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                      Use 4-7-8 breathing technique
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                      Splash cold water on face
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                      Step outside or change environment
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                      Call someone you trust
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 text-lg flex items-center gap-2">
                    <Clock className="h-5 w-5 text-pink-600" />
                    Short-term (same day):
                  </h4>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-pink-500 mt-0.5 flex-shrink-0" />
                      Take a walk in nature
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-pink-500 mt-0.5 flex-shrink-0" />
                      Practice progressive muscle relaxation
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-pink-500 mt-0.5 flex-shrink-0" />
                      Write in a journal
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-pink-500 mt-0.5 flex-shrink-0" />
                      Do something you enjoy
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border-l-4 border-red-400">
                <p className="text-gray-700">
                  <strong>Remember:</strong> If stress feels unmanageable or
                  you're having thoughts of self-harm, please reach out to a
                  mental health professional, call a crisis hotline, or go to
                  your nearest emergency room.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-gradient-to-r from-blue-50 to-indigo-50 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-blue-200/50 text-center">
            <h2 className="text-3xl font-light text-gray-900 mb-6">
              Professional Support
            </h2>
            <p className="text-gray-700 mb-8 text-lg max-w-3xl mx-auto">
              While these techniques are effective for managing everyday stress,
              chronic stress may require professional support. Lab2Life's
              holistic approach includes stress assessment and personalized
              stress management strategies.
            </p>
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl max-w-md mx-auto mb-8">
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong>Email:</strong> consults@lab2life.com
                </p>
                <p>
                  <strong>Phone:</strong> 1800 102 0253
                </p>
                <p>
                  <strong>Website:</strong> lab2life.com
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/get-in-touch"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full hover:from-blue-600 hover:to-indigo-600 transition-all hover:scale-105 font-medium text-lg shadow-xl"
              >
                Get Stress Consultation
              </a>
              <a
                href="/book-a-test"
                className="px-8 py-4 border-2 border-blue-200 bg-white/70 backdrop-blur-sm text-gray-700 rounded-full hover:border-blue-300 hover:bg-white/90 transition-all font-medium text-lg shadow-lg"
              >
                Book Lab Test
              </a>
            </div>
          </section>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { font-size: 12px; }
          h1 { font-size: 24px; }
          h2 { font-size: 18px; }
          h3 { font-size: 16px; }
        }
      `}</style>
    </div>
  );
}
