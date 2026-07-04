"use client";

import { useState } from "react";
import { Download, Printer, Heart } from "lucide-react";

export default function GratitudeJournalPage() {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [reflections, setReflections] = useState({});

  const updateReflection = (day, value) => {
    setReflections((prev) => ({
      ...prev,
      [day]: value,
    }));
  };

  const weeks = [
    {
      title: "Week 1: Foundations of Gratitude – Noticing the Everyday",
      description:
        "Focus on simple awareness of what's already good in your life. This builds the habit without overwhelm.",
      days: [
        {
          day: 1,
          prompt:
            "List three things you're grateful for today, big or small (e.g., a hot shower, a kind smile from a stranger).",
        },
        {
          day: 2,
          prompt:
            "Reflect on something in nature you're thankful for (e.g., the sunrise, a blooming flower). Step outside if possible.",
        },
        {
          day: 3,
          prompt:
            "Appreciate a meal or food item—describe its taste, texture, and how it nourishes you.",
        },
        {
          day: 4,
          prompt:
            "Think of a skill or ability you have (e.g., cooking, listening) and why you're grateful for it.",
        },
        {
          day: 5,
          prompt:
            "Recall a positive memory from the past week and jot down why it brings you joy.",
        },
        {
          day: 6,
          prompt:
            "Express gratitude for your home or a cozy space—note what makes it comforting.",
        },
        {
          day: 7,
          prompt:
            "Free day! Write a 'gratitude letter' to yourself about one thing you did well this week.",
        },
      ],
      reflection:
        "How did focusing on the basics make you feel more present? Celebrate with a small treat.",
    },
    {
      title: "Week 2: Gratitude in Relationships – Connecting with Others",
      description:
        "Shift to interpersonal appreciation to strengthen bonds and foster empathy.",
      days: [
        {
          day: 8,
          prompt:
            "Name a friend or family member and three reasons you're grateful for them.",
        },
        {
          day: 9,
          prompt:
            "Think of a kind act someone did for you recently—how did it impact you?",
        },
        {
          day: 10,
          prompt:
            "Appreciate a colleague or acquaintance; consider sending them a quick thank-you note (optional but rewarding!).",
        },
        {
          day: 11,
          prompt:
            "Reflect on a pet or animal companion and the joy they bring.",
        },
        {
          day: 12,
          prompt:
            "Express thanks for a meaningful conversation—what made it special?",
        },
        {
          day: 13,
          prompt:
            "Gratitude for community (e.g., neighbors, online groups)—how do they support you?",
        },
        {
          day: 14,
          prompt:
            "Creative twist: Draw or doodle a 'gratitude web' connecting people you're thankful for.",
        },
      ],
      reflection:
        "Notice any warmer interactions? Gratitude often sparks reciprocity.",
    },
    {
      title: "Week 3: Self-Gratitude – Honoring Your Body and Mind",
      description:
        "Turn inward for self-compassion, a key to resilience and health in lifestyle medicine.",
      days: [
        {
          day: 15,
          prompt:
            "Appreciate one aspect of your physical health (e.g., strong legs for walking).",
        },
        {
          day: 16,
          prompt:
            "Thank your body for a sense (e.g., sight, hearing)—experience it mindfully today.",
        },
        {
          day: 17,
          prompt:
            "Reflect on a personal strength or trait (e.g., resilience, creativity).",
        },
        {
          day: 18,
          prompt:
            "Gratitude for a healthy habit you've maintained (e.g., exercise, hydration).",
        },
        {
          day: 19,
          prompt:
            "Acknowledge a challenge you've overcome and what it taught you.",
        },
        {
          day: 20,
          prompt:
            "Appreciate your mind—thank it for a good idea or moment of clarity.",
        },
        {
          day: 21,
          prompt:
            "Fun challenge: Mirror gratitude—look in the mirror and say one thing you love about yourself aloud.",
        },
      ],
      reflection:
        "Has this boosted your self-esteem? Self-gratitude is like medicine for the soul.",
    },
    {
      title:
        "Week 4: Gratitude in Challenges and the Future – Building Resilience",
      description:
        "Explore deeper layers, turning obstacles into opportunities and envisioning positivity ahead.",
      days: [
        {
          day: 22,
          prompt:
            "Find silver linings in a recent difficulty (e.g., 'It taught me patience').",
        },
        {
          day: 23,
          prompt:
            "Appreciate a lesson from a past setback—how has it shaped you positively?",
        },
        {
          day: 24,
          prompt:
            "Gratitude for opportunities ahead (e.g., a new goal or adventure).",
        },
        {
          day: 25,
          prompt:
            "Reflect on global or societal things you're thankful for (e.g., innovation, kindness in the world).",
        },
        {
          day: 26,
          prompt:
            "Creative prompt: Write a 'future gratitude' list for things you anticipate (e.g., a vacation).",
        },
        {
          day: 27,
          prompt:
            "Thank something unexpected today (e.g., a delay that led to a nice chat).",
        },
        {
          day: 28,
          prompt:
            "Integration day: Review your journal and pick your top three gratitudes from the month.",
        },
        {
          day: 29,
          prompt:
            "Share gratitude—tell someone (or post anonymously) about this practice.",
        },
        {
          day: 30,
          prompt:
            "Vision board: Jot or sketch what a gratitude-filled life looks like for you moving forward.",
        },
      ],
      reflection:
        "How has embracing challenges changed your perspective? You've completed the journal—congratulations!",
    },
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
    element.download = "Lab2Life-30-Day-Gratitude-Journal.html";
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
    <title>Lab2Life: 30-Day Gratitude Journal</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            background-color: #f9f9f9;
            color: #333;
            margin: 0;
            padding: 20px;
            line-height: 1.6;
        }
        header {
            text-align: center;
            padding: 40px 0;
            background-color: #e0f7fa;
            border-bottom: 2px solid #ccc;
        }
        h1 {
            color: #00796b;
        }
        .intro, .beyond {
            max-width: 800px;
            margin: 0 auto 40px;
            padding: 20px;
            background-color: #fff;
            border: 1px solid #ddd;
            border-radius: 8px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        .page {
            max-width: 800px;
            margin: 40px auto;
            padding: 30px;
            background-color: #fff;
            border: 1px solid #ddd;
            border-radius: 8px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            position: relative;
            page-break-after: always;
        }
        .page h2 {
            color: #00796b;
            border-bottom: 2px solid #00796b;
            padding-bottom: 10px;
        }
        .page h3 {
            color: #004d40;
        }
        .reflection {
            font-style: italic;
            color: #555;
            margin-top: 20px;
            padding: 10px;
            background-color: #f0f0f0;
            border-left: 4px solid #00796b;
        }
        .journal-space {
            margin: 20px 0;
        }
        textarea {
            width: 100%;
            min-height: 200px;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-family: inherit;
            resize: vertical;
        }
        footer {
            text-align: center;
            padding: 20px;
            background-color: #e0f7fa;
            border-top: 2px solid #ccc;
            margin-top: 40px;
        }
        @media print {
            body { background: white; }
            .page { box-shadow: none; border: none; }
        }
    </style>
</head>
<body>
    <header>
        <h1>🦋 Cultivating Joy Through Appreciation</h1>
        <p>A 30-Day Gratitude Journal from Lab2Life</p>
    </header>
    <section class="intro">
        <h2>Welcome to Your Gratitude Journey</h2>
        <p>As a lifestyle medicine physician at Lab2Life, I know that gratitude is a powerful, evidence-based practice that can reduce stress, improve sleep, boost immune function, and enhance overall well-being. Studies show that regular gratitude exercises rewire the brain for positivity, helping prevent and manage chronic conditions like anxiety, depression, and heart disease.</p>
        <p>This 30-day journal is designed to be simple (just 5-10 minutes a day), compelling (with varied prompts to keep you engaged), and interesting (incorporating themes, reflections, and creative twists). You'll build a gratitude habit step by step, starting with basics and evolving into deeper appreciation. Track your progress here or in your own notebook, and notice how your mindset shifts over the month.</p>
        <h3>How to Get Started</h3>
        <ul>
            <li><strong>Daily Routine</strong>: Set aside a quiet time, like morning coffee or bedtime. Reflect on the prompt, write 3-5 sentences, and savor the feeling.</li>
            <li><strong>Tips for Success</strong>: Be specific (e.g., "I'm grateful for the warm hug from my partner" vs. "family"). If you miss a day, just pick up where you left off—no judgment!</li>
            <li><strong>Weekly Check-Ins</strong>: At the end of each week, note one positive change you've noticed (e.g., better mood or deeper connections).</li>
            <li><strong>Materials Needed</strong>: Just a notebook or digital notes app.</li>
        </ul>
        <p>🦋 Soma the Butterfly will flutter through these pages, guiding you with gentle reminders of transformation and growth.</p>
    </section>
    
    ${weeks
      .map(
        (week, weekIndex) => `
    <section class="page">
        <h2>${week.title}</h2>
        <p>${week.description}</p>
    </section>
    
    ${week.days
      .map(
        (day) => `
    <section class="page">
        <h3>Day ${day.day}</h3>
        <p>${day.prompt}</p>
        <div class="journal-space">
            <p>Your Reflections:</p>
            <textarea placeholder="Write here..."></textarea>
        </div>
    </section>
    `,
      )
      .join("")}
    
    <section class="page">
        <div class="reflection">
            <p><strong>Week ${weekIndex + 1} Reflection:</strong> ${week.reflection}</p>
            <textarea rows="5" placeholder="Your weekly notes..."></textarea>
        </div>
    </section>
    `,
      )
      .join("")}
    
    <section class="beyond">
        <h2>Beyond the Month: Sustaining Your Practice</h2>
        <p>To make gratitude a lifelong habit:</p>
        <ul>
            <li>Continue with 3 gratitudes daily or weekly themes.</li>
            <li>Join or create a gratitude group for accountability.</li>
            <li>Revisit this journal seasonally for a refresh.</li>
            <li>Track long-term benefits, like improved mood or relationships, and consult your physician if integrating with other lifestyle changes.</li>
        </ul>
        <p>This journal is a gateway to a more vibrant life. If you'd like personalized adaptations or more resources, reach out through Lab2Life consultations.</p>
        <p style="text-align: center; font-weight: bold; color: #00796b;">🦋 Thank you for taking this journey with Soma and the Lab2Life team! 🦋</p>
    </section>
    
    <footer>
        <p>&copy; 2024 Lab2Life. All rights reserved.</p>
        <p>Transform your health through lifestyle medicine.</p>
    </footer>
</body>
</html>`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  30-Day Gratitude Journal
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
          <div className="flex items-center space-x-3 mb-6">
            <Heart className="w-8 h-8 text-pink-500" />
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome to Your Gratitude Journey
            </h2>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700">
            <p>
              As a lifestyle medicine physician at Lab2Life, I know that
              gratitude is a powerful, evidence-based practice that can reduce
              stress, improve sleep, boost immune function, and enhance overall
              well-being. Studies show that regular gratitude exercises rewire
              the brain for positivity, helping prevent and manage chronic
              conditions like anxiety, depression, and heart disease.
            </p>

            <p>
              This 30-day journal is designed to be simple (just 5-10 minutes a
              day), compelling (with varied prompts to keep you engaged), and
              interesting (incorporating themes, reflections, and creative
              twists). You'll build a gratitude habit step by step, starting
              with basics and evolving into deeper appreciation.
            </p>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-6 my-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                How to Get Started
              </h3>
              <ul className="space-y-2">
                <li>
                  <strong>Daily Routine:</strong> Set aside a quiet time, like
                  morning coffee or bedtime. Reflect on the prompt, write 3-5
                  sentences, and savor the feeling.
                </li>
                <li>
                  <strong>Tips for Success:</strong> Be specific (e.g., "I'm
                  grateful for the warm hug from my partner" vs. "family"). If
                  you miss a day, just pick up where you left off—no judgment!
                </li>
                <li>
                  <strong>Weekly Check-Ins:</strong> At the end of each week,
                  note one positive change you've noticed (e.g., better mood or
                  deeper connections).
                </li>
                <li>
                  <strong>Materials Needed:</strong> Just a notebook or digital
                  notes app.
                </li>
              </ul>
            </div>

            <p className="text-center text-pink-600 font-medium">
              🦋 Soma the Butterfly will flutter through these pages, guiding
              you with gentle reminders of transformation and growth.
            </p>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Choose Your Week
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {weeks.map((week, index) => (
              <button
                key={index}
                onClick={() => setSelectedWeek(index + 1)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedWeek === index + 1
                    ? "border-purple-500 bg-purple-50 text-purple-900"
                    : "border-gray-200 hover:border-purple-300 hover:bg-purple-25"
                }`}
              >
                <div className="font-semibold">Week {index + 1}</div>
                <div className="text-sm text-gray-600 mt-1">
                  {week.title.split(" – ")[1]}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Week Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
              {selectedWeek}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {currentWeek.title}
              </h2>
              <p className="text-gray-600">{currentWeek.description}</p>
            </div>
          </div>

          {/* Daily Prompts */}
          <div className="space-y-8">
            {currentWeek.days.map((day) => (
              <div key={day.day} className="border-l-4 border-purple-400 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Day {day.day}
                </h3>
                <p className="text-gray-700 mb-4">{day.prompt}</p>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Reflections:
                  </label>
                  <textarea
                    className="w-full min-h-[150px] p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-vertical"
                    placeholder="Write your thoughts here..."
                    value={reflections[day.day] || ""}
                    onChange={(e) => updateReflection(day.day, e.target.value)}
                  />
                </div>
              </div>
            ))}

            {/* Weekly Reflection */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Week {selectedWeek} Reflection
              </h3>
              <p className="text-gray-700 mb-4">{currentWeek.reflection}</p>
              <textarea
                className="w-full min-h-[100px] p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-vertical"
                placeholder="Your weekly notes..."
                value={reflections[`week${selectedWeek}`] || ""}
                onChange={(e) =>
                  updateReflection(`week${selectedWeek}`, e.target.value)
                }
              />
            </div>
          </div>
        </div>

        {/* Final Section */}
        {selectedWeek === 4 && (
          <div className="bg-gradient-to-r from-teal-50 to-purple-50 rounded-2xl shadow-lg p-8 mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Beyond the Month: Sustaining Your Practice
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>To make gratitude a lifelong habit:</p>
              <ul>
                <li>Continue with 3 gratitudes daily or weekly themes.</li>
                <li>Join or create a gratitude group for accountability.</li>
                <li>Revisit this journal seasonally for a refresh.</li>
                <li>
                  Track long-term benefits, like improved mood or relationships,
                  and consult your physician if integrating with other lifestyle
                  changes.
                </li>
              </ul>
              <p>
                This journal is a gateway to a more vibrant life. If you'd like
                personalized adaptations or more resources, reach out through
                Lab2Life consultations.
              </p>
              <p className="text-center text-purple-600 font-bold text-lg">
                🦋 Thank you for taking this journey with Soma and the Lab2Life
                team! 🦋
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
