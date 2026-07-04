"use client";

import { useState } from "react";
import { Download, Printer, Heart, Calendar, Users, Brain, TrendingUp } from "lucide-react";

export default function GratitudeWorkshopPage() {
  const [selectedWeek, setSelectedWeek] = useState(1);

  const weeks = [
    {
      week: 1,
      title: "Foundations of Gratitude – Noticing the Everyday",
      description: "Focus on simple awareness of what's already good in your life. This builds the habit without overwhelm.",
      icon: Heart,
      color: "from-pink-400 to-rose-500",
      days: [
        "List three things you're grateful for today, big or small (e.g., a hot shower, a kind smile from a stranger).",
        "Reflect on something in nature you're thankful for (e.g., the sunrise, a blooming flower). Step outside if possible.",
        "Appreciate a meal or food item—describe its taste, texture, and how it nourishes you.",
        "Think of a skill or ability you have (e.g., cooking, listening) and why you're grateful for it.",
        "Recall a positive memory from the past week and jot down why it brings you joy.",
        "Express gratitude for your home or a cozy space—note what makes it comforting.",
        "Free day! Write a \"gratitude letter\" to yourself about one thing you did well this week."
      ],
      reflection: "How did focusing on the basics make you feel more present? Celebrate with a small treat."
    },
    {
      week: 2,
      title: "Gratitude in Relationships – Connecting with Others",
      description: "Shift to interpersonal appreciation to strengthen bonds and foster empathy.",
      icon: Users,
      color: "from-purple-400 to-pink-500",
      days: [
        "Name a friend or family member and three reasons you're grateful for them.",
        "Think of a kind act someone did for you recently—how did it impact you?",
        "Appreciate a colleague or acquaintance; consider sending them a quick thank-you note (optional but rewarding!).",
        "Reflect on a pet or animal companion and the joy they bring.",
        "Express thanks for a meaningful conversation—what made it special?",
        "Gratitude for community (e.g., neighbors, online groups)—how do they support you?",
        "Creative twist: Draw or doodle a \"gratitude web\" connecting people you're thankful for."
      ],
      reflection: "Notice any warmer interactions? Gratitude often sparks reciprocity."
    },
    {
      week: 3,
      title: "Self-Gratitude – Honoring Your Body and Mind",
      description: "Turn inward for self-compassion, a key to resilience and health in lifestyle medicine.",
      icon: Brain,
      color: "from-blue-400 to-purple-500",
      days: [
        "Appreciate one aspect of your physical health (e.g., strong legs for walking).",
        "Thank your body for a sense (e.g., sight, hearing)—experience it mindfully today.",
        "Reflect on a personal strength or trait (e.g., resilience, creativity).",
        "Gratitude for a healthy habit you've maintained (e.g., exercise, hydration).",
        "Acknowledge a challenge you've overcome and what it taught you.",
        "Appreciate your mind—thank it for a good idea or moment of clarity.",
        "Fun challenge: Mirror gratitude—look in the mirror and say one thing you love about yourself aloud."
      ],
      reflection: "Has this boosted your self-esteem? Self-gratitude is like medicine for the soul."
    },
    {
      week: 4,
      title: "Gratitude in Challenges and the Future – Building Resilience",
      description: "Explore deeper layers, turning obstacles into opportunities and envisioning positivity ahead.",
      icon: TrendingUp,
      color: "from-teal-400 to-blue-500",
      days: [
        "Find silver linings in a recent difficulty (e.g., \"It taught me patience\").",
        "Appreciate a lesson from a past setback—how has it shaped you positively?",
        "Gratitude for opportunities ahead (e.g., a new goal or adventure).",
        "Reflect on global or societal things you're thankful for (e.g., innovation, kindness in the world).",
        "Creative prompt: Write a \"future gratitude\" list for things you anticipate (e.g., a vacation).",
        "Thank something unexpected today (e.g., a delay that led to a nice chat).",
        "Integration day: Review your journal and pick your top three gratitudes from the month.",
        "Share gratitude—tell someone (or post anonymously) about this practice.",
        "Vision board: Jot or sketch what a gratitude-filled life looks like for you moving forward."
      ],
      reflection: "How has embracing challenges changed your perspective? You've completed the workshop—congratulations!"
    }
  ];

  const currentWeek = weeks[selectedWeek - 1];

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const htmlContent = generateFullHTML();
    const file = new Blob([htmlContent], { type: "text/html" });
    element.href = URL.createObjectURL(file);
    element.download = "Gratitude-Practice-Workshop.html";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const generateFullHTML = () => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>One-Month Gratitude Practice Workshop</title>
    <style>
        body {
            font-family: 'Georgia', serif;
            background-color: #fefefe;
            color: #333;
            margin: 0;
            padding: 20px;
            line-height: 1.7;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 40px;
            background-color: #fff;
            border: 1px solid #e5e5e5;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        header {
            text-align: center;
            padding: 30px 0;
            border-bottom: 3px solid #e2e8f0;
            margin-bottom: 40px;
        }
        h1 {
            color: #2d3748;
            font-size: 2.5rem;
            margin-bottom: 10px;
            font-weight: 700;
        }
        h2 {
            color: #4a5568;
            font-size: 1.8rem;
            margin-top: 40px;
            margin-bottom: 20px;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 10px;
        }
        h3 {
            color: #2d3748;
            font-size: 1.4rem;
            margin-top: 30px;
            margin-bottom: 15px;
        }
        .subtitle {
            color: #718096;
            font-size: 1.2rem;
            font-style: italic;
        }
        .intro {
            background: linear-gradient(135deg, #f7fafc 0%, #e2e8f0 100%);
            padding: 30px;
            border-radius: 10px;
            margin: 30px 0;
            border-left: 4px solid #667eea;
        }
        .week-section {
            margin: 40px 0;
            padding: 30px;
            border-radius: 10px;
            page-break-inside: avoid;
        }
        .week-1 { background: linear-gradient(135deg, #fed7d7 0%, #feb2b2 100%); }
        .week-2 { background: linear-gradient(135deg, #e9d8fd 0%, #d6bcfa 100%); }
        .week-3 { background: linear-gradient(135deg, #bee3f8 0%, #90cdf4 100%); }
        .week-4 { background: linear-gradient(135deg, #c6f6d5 0%, #9ae6b4 100%); }
        .day-prompt {
            margin: 15px 0;
            padding: 15px;
            background-color: rgba(255, 255, 255, 0.8);
            border-radius: 8px;
            border-left: 3px solid #4a5568;
        }
        .day-number {
            font-weight: bold;
            color: #2d3748;
            margin-bottom: 8px;
        }
        .reflection {
            margin-top: 25px;
            padding: 20px;
            background-color: rgba(255, 255, 255, 0.9);
            border-radius: 8px;
            font-style: italic;
            border: 2px dashed #a0aec0;
        }
        ul, ol {
            padding-left: 25px;
        }
        li {
            margin: 8px 0;
        }
        .getting-started {
            background-color: #f7fafc;
            padding: 25px;
            border-radius: 10px;
            margin: 25px 0;
        }
        .beyond {
            background: linear-gradient(135deg, #edf2f7 0%, #e2e8f0 100%);
            padding: 30px;
            border-radius: 10px;
            margin: 40px 0;
            border: 2px solid #cbd5e0;
        }
        @media print {
            body { background: white; }
            .container { box-shadow: none; border: none; }
            .week-section { page-break-before: always; }
        }
        @page {
            margin: 1in;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>One-Month Gratitude Practice Workshop</h1>
            <p class="subtitle">Cultivating Joy Through Appreciation</p>
        </header>
        
        <div class="intro">
            <p>Welcome to the Gratitude Workshop! Gratitude isn't just a feel-good habit—it's a powerful, evidence-based practice that can reduce stress, improve sleep, boost immune function, and enhance overall well-being. Studies show that regular gratitude exercises rewire the brain for positivity, helping prevent and manage chronic conditions like anxiety, depression, and heart disease.</p>
            
            <p>This 30-day plan is designed to be simple (just 5-10 minutes a day), compelling (with varied prompts to keep you engaged), and interesting (incorporating themes, reflections, and creative twists). You'll build a gratitude habit step by step, starting with basics and evolving into deeper appreciation. Track your progress in a journal or app, and notice how your mindset shifts over the month.</p>
        </div>

        <div class="getting-started">
            <h2>How to Get Started</h2>
            <ul>
                <li><strong>Daily Routine:</strong> Set aside a quiet time, like morning coffee or bedtime. Reflect on the prompt, write 3-5 sentences, and savor the feeling.</li>
                <li><strong>Tips for Success:</strong> Be specific (e.g., "I'm grateful for the warm hug from my partner" vs. "family"). If you miss a day, just pick up where you left off—no judgment!</li>
                <li><strong>Weekly Check-Ins:</strong> At the end of each week, note one positive change you've noticed (e.g., better mood or deeper connections).</li>
                <li><strong>Materials Needed:</strong> Just a notebook or digital notes app.</li>
            </ul>
        </div>

        ${weeks.map(week => `
        <div class="week-section week-${week.week}">
            <h2>Week ${week.week}: ${week.title}</h2>
            <p><em>${week.description}</em></p>
            
            ${week.days.map((day, index) => `
            <div class="day-prompt">
                <div class="day-number">Day ${(week.week - 1) * 7 + index + 1}:</div>
                <div>${day}</div>
            </div>
            `).join('')}
            
            <div class="reflection">
                <strong>Week ${week.week} Reflection:</strong> ${week.reflection}
            </div>
        </div>
        `).join('')}

        <div class="beyond">
            <h2>Beyond the Month: Sustaining Your Practice</h2>
            <p>To make gratitude a lifelong habit:</p>
            <ul>
                <li>Continue with 3 gratitudes daily or weekly themes.</li>
                <li>Join or create a gratitude group for accountability.</li>
                <li>Revisit this plan seasonally for a refresh.</li>
                <li>Track long-term benefits, like improved mood or relationships, and consult your physician if integrating with other lifestyle changes.</li>
            </ul>
            <p>This workshop is a gateway to a more vibrant life. Remember, gratitude grows what you focus on—start today!</p>
        </div>
    </div>
</body>
</html>`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  One-Month Gratitude Practice Workshop
                </h1>
                <p className="text-gray-600">
                  Cultivating Joy Through Appreciation
                </p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-lg leading-relaxed">
              Welcome to the Gratitude Workshop! Gratitude isn't just a feel-good habit—it's a powerful, evidence-based practice that can reduce stress, improve sleep, boost immune function, and enhance overall well-being. Studies show that regular gratitude exercises rewire the brain for positivity, helping prevent and manage chronic conditions like anxiety, depression, and heart disease.
            </p>

            <p>
              This 30-day plan is designed to be simple (just 5-10 minutes a day), compelling (with varied prompts to keep you engaged), and interesting (incorporating themes, reflections, and creative twists). You'll build a gratitude habit step by step, starting with basics and evolving into deeper appreciation.
            </p>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-6 my-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                How to Get Started
              </h3>
              <ul className="space-y-2">
                <li>
                  <strong>Daily Routine:</strong> Set aside a quiet time, like morning coffee or bedtime. Reflect on the prompt, write 3-5 sentences, and savor the feeling.
                </li>
                <li>
                  <strong>Tips for Success:</strong> Be specific (e.g., "I'm grateful for the warm hug from my partner" vs. "family"). If you miss a day, just pick up where you left off—no judgment!
                </li>
                <li>
                  <strong>Weekly Check-Ins:</strong> At the end of each week, note one positive change you've noticed (e.g., better mood or deeper connections).
                </li>
                <li>
                  <strong>Materials Needed:</strong> Just a notebook or digital notes app.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Choose Your Week
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {weeks.map((week) => {
              const IconComponent = week.icon;
              return (
                <button
                  key={week.week}
                  onClick={() => setSelectedWeek(week.week)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedWeek === week.week
                      ? "border-purple-500 bg-purple-50 text-purple-900"
                      : "border-gray-200 hover:border-purple-300 hover:bg-purple-25"
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <div className={`w-8 h-8 bg-gradient-to-r ${week.color} rounded-full flex items-center justify-center`}>
                      <IconComponent className="w-4 h-4 text-white" />
                    </div>
                    <div className="font-semibold">Week {week.week}</div>
                  </div>
                  <div className="text-sm text-gray-600 text-left">
                    {week.title.split(" – ")[1]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Week Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className={`w-12 h-12 bg-gradient-to-r ${currentWeek.color} rounded-full flex items-center justify-center`}>
              <currentWeek.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Week {currentWeek.week}: {currentWeek.title}
              </h2>
              <p className="text-gray-600">{currentWeek.description}</p>
            </div>
          </div>

          {/* Daily Prompts */}
          <div className="space-y-6">
            {currentWeek.days.map((day, index) => {
              const dayNumber = (currentWeek.week - 1) * 7 + index + 1;
              return (
                <div key={index} className="border-l-4 border-purple-400 pl-6 py-3">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-purple-600">
                          {dayNumber}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-700 leading-relaxed">{day}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Weekly Reflection */}
            <div className={`bg-gradient-to-r ${currentWeek.color} bg-opacity-20 rounded-lg p-6 mt-8`}>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Week {currentWeek.week} Reflection
              </h3>
              <p className="text-gray-700 italic">{currentWeek.reflection}</p>
            </div>
          </div>
        </div>

        {/* Final Section */}
        <div className="bg-gradient-to-r from-teal-50 to-purple-50 rounded-2xl shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Beyond the Month: Sustaining Your Practice
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p>To make gratitude a lifelong habit:</p>
            <ul>
              <li>Continue with 3 gratitudes daily or weekly themes.</li>
              <li>Join or create a gratitude group for accountability.</li>
              <li>Revisit this plan seasonally for a refresh.</li>
              <li>
                Track long-term benefits, like improved mood or relationships, and consult your physician if integrating with other lifestyle changes.
              </li>
            </ul>
            <p>
              This workshop is a gateway to a more vibrant life. Remember, gratitude grows what you focus on—start today!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}