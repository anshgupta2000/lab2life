import {
  Star,
  Target,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

export const assessmentCategories = [
    { name: "Work-Life Balance", icon: "⚖️", questions: 7 },
    { name: "Stress Management", icon: "🧘", questions: 8 },
    { name: "Physical Health", icon: "💪", questions: 6 },
    { name: "Mental Wellness", icon: "🧠", questions: 5 },
    { name: "Social Support", icon: "👥", questions: 4 },
];

export const questions = [
    // Work-Life Balance (7 questions)
    {
      id: 1,
      category: "Work-Life Balance",
      question: "How many hours do you work per week (including commute)?",
      options: [
        { text: "Less than 40 hours", value: 4, emoji: "😌" },
        { text: "40-45 hours", value: 3, emoji: "😊" },
        { text: "46-55 hours", value: 2, emoji: "😐" },
        { text: "56-65 hours", value: 1, emoji: "😰" },
        { text: "More than 65 hours", value: 0, emoji: "😵" },
      ],
    },
    {
      id: 2,
      category: "Work-Life Balance",
      question: "How well do you manage your work-life balance?",
      options: [
        { text: "Excellent balance", value: 4, emoji: "🌟" },
        { text: "Good balance with minor issues", value: 3, emoji: "👍" },
        { text: "Fair balance, some struggles", value: 2, emoji: "🤷" },
        { text: "Poor balance, often overwhelmed", value: 1, emoji: "😓" },
        { text: "No balance, work dominates life", value: 0, emoji: "😫" },
      ],
    },
    {
      id: 3,
      category: "Work-Life Balance",
      question: "How often do you take breaks during your workday?",
      options: [
        { text: "Regular breaks throughout the day", value: 4, emoji: "☕" },
        { text: "A few breaks per day", value: 3, emoji: "😌" },
        { text: "Only lunch break", value: 2, emoji: "🍽️" },
        { text: "Minimal breaks", value: 1, emoji: "😮‍💨" },
        { text: "No breaks, work continuously", value: 0, emoji: "🏃‍♂️" },
      ],
    },
    {
      id: 4,
      category: "Work-Life Balance",
      question: "How often do you feel you have time for activities you enjoy?",
      options: [
        { text: "Daily", value: 4, emoji: "🎨" },
        { text: "Several times per week", value: 3, emoji: "🎯" },
        { text: "Once or twice per week", value: 2, emoji: "⏰" },
        { text: "Rarely", value: 1, emoji: "😔" },
        { text: "Never", value: 0, emoji: "💔" },
      ],
    },
    {
      id: 5,
      category: "Work-Life Balance",
      question:
        "How well do you maintain boundaries between work and personal time?",
      options: [
        { text: "Excellent boundaries", value: 4, emoji: "🚧" },
        { text: "Good boundaries with minor overlap", value: 3, emoji: "✅" },
        { text: "Fair boundaries, some struggle", value: 2, emoji: "⚠️" },
        { text: "Poor boundaries, frequent overlap", value: 1, emoji: "📱" },
        { text: "No boundaries, work dominates", value: 0, emoji: "🌊" },
      ],
    },
    {
      id: 6,
      category: "Work-Life Balance",
      question: "How well do you manage your time and daily tasks?",
      options: [
        { text: "Excellent time management", value: 4, emoji: "⏰" },
        { text: "Good time management", value: 3, emoji: "📅" },
        { text: "Fair, sometimes overwhelmed", value: 2, emoji: "📝" },
        { text: "Poor, often behind on tasks", value: 1, emoji: "📋" },
        { text: "Very poor, constantly overwhelmed", value: 0, emoji: "🌪️" },
      ],
    },
    {
      id: 7,
      category: "Work-Life Balance",
      question: "How satisfied are you with your current life situation?",
      options: [
        { text: "Very satisfied", value: 4, emoji: "🎉" },
        { text: "Generally satisfied", value: 3, emoji: "😊" },
        { text: "Moderately satisfied", value: 2, emoji: "😐" },
        { text: "Somewhat unsatisfied", value: 1, emoji: "😕" },
        { text: "Very unsatisfied", value: 0, emoji: "😢" },
      ],
    },

    // Stress Management (8 questions)
    {
      id: 8,
      category: "Stress Management",
      question: "How often do you feel overwhelmed by daily responsibilities?",
      options: [
        { text: "Never", value: 4, emoji: "😇" },
        { text: "Rarely (once a week)", value: 3, emoji: "😌" },
        { text: "Sometimes (2-3 times a week)", value: 2, emoji: "😰" },
        { text: "Often (4-5 times a week)", value: 1, emoji: "😫" },
        { text: "Daily", value: 0, emoji: "🆘" },
      ],
    },
    {
      id: 9,
      category: "Stress Management",
      question: "How would you rate your current stress levels?",
      options: [
        {
          text: "Very low, I feel calm most of the time",
          value: 4,
          emoji: "🧘‍♀️",
        },
        { text: "Low, occasional mild stress", value: 3, emoji: "😊" },
        { text: "Moderate, manageable stress levels", value: 2, emoji: "😐" },
        { text: "High, frequently feel overwhelmed", value: 1, emoji: "😰" },
        { text: "Very high, constantly stressed", value: 0, emoji: "🚨" },
      ],
    },
    {
      id: 10,
      category: "Stress Management",
      question:
        "How often do you practice relaxation techniques (meditation, yoga, deep breathing)?",
      options: [
        { text: "Daily practice", value: 4, emoji: "🧘" },
        { text: "Several times per week", value: 3, emoji: "🕯️" },
        { text: "Once or twice per week", value: 2, emoji: "⏰" },
        { text: "Occasionally", value: 1, emoji: "🤔" },
        { text: "Never", value: 0, emoji: "❌" },
      ],
    },
    {
      id: 11,
      category: "Stress Management",
      question: "How do you typically handle conflict or difficult situations?",
      options: [
        { text: "Calmly and constructively", value: 4, emoji: "🤝" },
        { text: "Generally well with some stress", value: 3, emoji: "💪" },
        { text: "With moderate difficulty", value: 2, emoji: "😅" },
        {
          text: "With significant stress and difficulty",
          value: 1,
          emoji: "😰",
        },
        { text: "Avoid or become very overwhelmed", value: 0, emoji: "🏃‍♀️" },
      ],
    },
    {
      id: 12,
      category: "Stress Management",
      question: "How often do you feel anxious about future events?",
      options: [
        { text: "Never", value: 4, emoji: "😌" },
        { text: "Rarely", value: 3, emoji: "🙂" },
        { text: "Sometimes", value: 2, emoji: "😬" },
        { text: "Often", value: 1, emoji: "😰" },
        { text: "Constantly anxious", value: 0, emoji: "😵‍💫" },
      ],
    },
    {
      id: 13,
      category: "Stress Management",
      question: "How well do you prioritize self-care activities?",
      options: [
        { text: "Excellent, daily self-care", value: 4, emoji: "🛁" },
        { text: "Good, regular self-care", value: 3, emoji: "💆‍♀️" },
        { text: "Fair, occasional self-care", value: 2, emoji: "🧴" },
        { text: "Poor, rare self-care", value: 1, emoji: "😔" },
        { text: "Never prioritize self-care", value: 0, emoji: "💔" },
      ],
    },
    {
      id: 14,
      category: "Stress Management",
      question:
        "How often do you use substances (alcohol, caffeine, etc.) to cope with stress?",
      options: [
        { text: "Never", value: 4, emoji: "🚫" },
        { text: "Rarely", value: 3, emoji: "💧" },
        { text: "Sometimes", value: 2, emoji: "☕" },
        { text: "Often", value: 1, emoji: "🍷" },
        { text: "Daily dependence", value: 0, emoji: "⚠️" },
      ],
    },
    {
      id: 15,
      category: "Stress Management",
      question: "How often do you practice gratitude or positive thinking?",
      options: [
        { text: "Daily practice", value: 4, emoji: "🙏" },
        { text: "Several times per week", value: 3, emoji: "✨" },
        { text: "Occasionally", value: 2, emoji: "💭" },
        { text: "Rarely", value: 1, emoji: "🤷" },
        { text: "Never", value: 0, emoji: "😶" },
      ],
    },

    // Physical Health (6 questions)
    {
      id: 16,
      category: "Physical Health",
      question:
        "How often do you engage in physical exercise to manage stress?",
      options: [
        { text: "Daily", value: 4, emoji: "🏃‍♀️" },
        { text: "4-5 times per week", value: 3, emoji: "💪" },
        { text: "2-3 times per week", value: 2, emoji: "🚴‍♀️" },
        { text: "Once per week", value: 1, emoji: "🚶‍♀️" },
        { text: "Rarely or never", value: 0, emoji: "🛋️" },
      ],
    },
    {
      id: 17,
      category: "Physical Health",
      question: "How well do you sleep when stressed?",
      options: [
        { text: "Sleep quality unaffected by stress", value: 4, emoji: "😴" },
        { text: "Slightly affected, still sleep well", value: 3, emoji: "🛌" },
        { text: "Moderately affected, some difficulty", value: 2, emoji: "😪" },
        { text: "Significantly affected, poor sleep", value: 1, emoji: "😵‍💫" },
        { text: "Cannot sleep when stressed", value: 0, emoji: "🌙" },
      ],
    },
    {
      id: 18,
      category: "Physical Health",
      question:
        "How often do you experience muscle tension or headaches due to stress?",
      options: [
        { text: "Never", value: 4, emoji: "😌" },
        { text: "Rarely", value: 3, emoji: "🙂" },
        { text: "Sometimes", value: 2, emoji: "😣" },
        { text: "Often", value: 1, emoji: "🤕" },
        { text: "Daily", value: 0, emoji: "😵" },
      ],
    },
    {
      id: 19,
      category: "Physical Health",
      question:
        "How often do you eat comfort foods or skip meals when stressed?",
      options: [
        { text: "Never, maintain healthy eating", value: 4, emoji: "🥗" },
        { text: "Rarely", value: 3, emoji: "🍎" },
        { text: "Sometimes", value: 2, emoji: "🍕" },
        { text: "Often", value: 1, emoji: "🍔" },
        { text: "Always when stressed", value: 0, emoji: "🍟" },
      ],
    },
    {
      id: 20,
      category: "Physical Health",
      question: "How often do you experience digestive issues when stressed?",
      options: [
        { text: "Never", value: 4, emoji: "😊" },
        { text: "Rarely", value: 3, emoji: "🙂" },
        { text: "Sometimes", value: 2, emoji: "😐" },
        { text: "Often", value: 1, emoji: "😣" },
        { text: "Always when stressed", value: 0, emoji: "🤢" },
      ],
    },
    {
      id: 21,
      category: "Physical Health",
      question: "How often do you spend time in nature or outdoors?",
      options: [
        { text: "Daily", value: 4, emoji: "🌳" },
        { text: "Several times per week", value: 3, emoji: "🌿" },
        { text: "Once or twice per week", value: 2, emoji: "🌱" },
        { text: "Occasionally", value: 1, emoji: "🏠" },
        { text: "Rarely or never", value: 0, emoji: "🏢" },
      ],
    },

    // Mental Wellness (5 questions)
    {
      id: 22,
      category: "Mental Wellness",
      question:
        "How often do you experience racing thoughts or difficulty concentrating?",
      options: [
        { text: "Never", value: 4, emoji: "🧘‍♀️" },
        { text: "Rarely", value: 3, emoji: "😌" },
        { text: "Sometimes", value: 2, emoji: "🤔" },
        { text: "Often", value: 1, emoji: "😵‍💫" },
        { text: "Daily", value: 0, emoji: "🌪️" },
      ],
    },
    {
      id: 23,
      category: "Mental Wellness",
      question: "How often do you feel irritable or short-tempered?",
      options: [
        { text: "Never", value: 4, emoji: "😇" },
        { text: "Rarely", value: 3, emoji: "😊" },
        { text: "Sometimes", value: 2, emoji: "😤" },
        { text: "Often", value: 1, emoji: "😠" },
        { text: "Daily", value: 0, emoji: "🤬" },
      ],
    },
    {
      id: 24,
      category: "Mental Wellness",
      question: "How well do you adapt to unexpected changes or challenges?",
      options: [
        { text: "Very well, embrace change", value: 4, emoji: "🌟" },
        {
          text: "Generally well with some adjustment time",
          value: 3,
          emoji: "👍",
        },
        { text: "Moderately well with stress", value: 2, emoji: "😅" },
        {
          text: "Poorly, changes cause significant stress",
          value: 1,
          emoji: "😰",
        },
        { text: "Very poorly, overwhelmed by change", value: 0, emoji: "😵" },
      ],
    },
    {
      id: 25,
      category: "Mental Wellness",
      question: "How often do you laugh or experience joy in your daily life?",
      options: [
        { text: "Daily", value: 4, emoji: "😄" },
        { text: "Several times per week", value: 3, emoji: "😊" },
        { text: "Once or twice per week", value: 2, emoji: "🙂" },
        { text: "Occasionally", value: 1, emoji: "😐" },
        { text: "Rarely or never", value: 0, emoji: "😔" },
      ],
    },
    {
      id: 26,
      category: "Mental Wellness",
      question:
        "How well do you communicate your needs and boundaries to others?",
      options: [
        { text: "Very well, clear communication", value: 4, emoji: "💬" },
        { text: "Generally well", value: 3, emoji: "🗣️" },
        { text: "Sometimes struggle", value: 2, emoji: "😬" },
        { text: "Often struggle", value: 1, emoji: "😕" },
        { text: "Very poorly, avoid communication", value: 0, emoji: "🤐" },
      ],
    },

    // Social Support (4 questions)
    {
      id: 27,
      category: "Social Support",
      question: "How satisfied are you with your social relationships?",
      options: [
        {
          text: "Very satisfied, strong support network",
          value: 4,
          emoji: "👨‍👩‍👧‍👦",
        },
        { text: "Satisfied with most relationships", value: 3, emoji: "👥" },
        { text: "Moderately satisfied", value: 2, emoji: "🤝" },
        { text: "Somewhat unsatisfied", value: 1, emoji: "😕" },
        { text: "Very unsatisfied, feel isolated", value: 0, emoji: "😞" },
      ],
    },
    {
      id: 28,
      category: "Social Support",
      question:
        "How often do you seek support from friends, family, or professionals?",
      options: [
        { text: "Regularly when needed", value: 4, emoji: "🤗" },
        { text: "Sometimes when overwhelmed", value: 3, emoji: "🆘" },
        { text: "Rarely, prefer to handle alone", value: 2, emoji: "🤷" },
        { text: "Almost never", value: 1, emoji: "😔" },
        { text: "Never, avoid seeking help", value: 0, emoji: "🚫" },
      ],
    },
    {
      id: 29,
      category: "Social Support",
      question: "How supportive is your immediate environment (home, work)?",
      options: [
        { text: "Very supportive", value: 4, emoji: "🏡" },
        { text: "Generally supportive", value: 3, emoji: "👍" },
        { text: "Moderately supportive", value: 2, emoji: "😐" },
        { text: "Somewhat supportive", value: 1, emoji: "😕" },
        { text: "Not supportive, adds stress", value: 0, emoji: "💔" },
      ],
    },
    {
      id: 30,
      category: "Social Support",
      question:
        "How motivated are you to make changes to improve your stress management and lifestyle?",
      options: [
        { text: "Very motivated, ready to start now", value: 4, emoji: "🚀" },
        { text: "Motivated, planning to make changes", value: 3, emoji: "💪" },
        { text: "Somewhat motivated", value: 2, emoji: "🤔" },
        { text: "Low motivation", value: 1, emoji: "😴" },
        { text: "Not motivated to change", value: 0, emoji: "🤷‍♀️" },
      ],
    },
];

export const getResultsData = (totalScore, questionsLength) => {
    const maxScore = questionsLength * 4;
    const percentage = Math.round((totalScore / maxScore) * 100);

    if (percentage >= 85) {
      return {
        level: "Excellent",
        grade: "A+",
        color: "text-green-600",
        bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
        icon: Star,
        description:
          "Outstanding! Your stress management and lifestyle habits are exemplary. You have excellent coping strategies and maintain great balance.",
        scoreColor: "text-green-600",
        recommendations: [
          "Continue your current excellent practices",
          "Consider mentoring others in stress management",
          "Share your success strategies with your community",
          "Fine-tune your practices for optimal performance",
        ],
      };
    } else if (percentage >= 70) {
      return {
        level: "Good",
        grade: "B+",
        color: "text-blue-600",
        bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
        icon: TrendingUp,
        description:
          "Good work! Your stress management is generally solid with some areas for improvement.",
        scoreColor: "text-blue-600",
        recommendations: [
          "Incorporate regular relaxation techniques",
          "Improve work-life boundaries",
          "Increase physical activity for stress relief",
          "Practice mindfulness or meditation regularly",
        ],
      };
    } else if (percentage >= 50) {
      return {
        level: "Needs Attention",
        grade: "C",
        color: "text-yellow-600",
        bgColor: "bg-gradient-to-br from-yellow-50 to-orange-50",
        icon: Target,
        description:
          "There's room for improvement. Your stress levels and lifestyle patterns need attention to prevent burnout.",
        scoreColor: "text-yellow-600",
        recommendations: [
          "Start with simple stress reduction techniques",
          "Prioritize better sleep hygiene",
          "Set clearer boundaries at work",
          "Seek support from friends or professionals",
        ],
      };
    } else {
      return {
        level: "High Risk",
        grade: "D",
        color: "text-red-600",
        bgColor: "bg-gradient-to-br from-red-50 to-pink-50",
        icon: AlertCircle,
        description:
          "Urgent attention needed! Your stress levels and lifestyle patterns indicate high risk for burnout and health issues.",
        scoreColor: "text-red-600",
        recommendations: [
          "Consult with a healthcare provider immediately",
          "Consider professional stress management programs",
          "Take immediate steps to reduce workload",
          "Implement emergency self-care measures",
        ],
      };
    }
};

export const getCategoryScore = (categoryName, questions, answers) => {
    const categoryQuestions = questions.filter(
      (q) => q.category === categoryName,
    );
    const categoryAnswers = categoryQuestions.map((q, index) => {
      const questionIndex = questions.findIndex(
        (question) => question.id === q.id,
      );
      return answers[questionIndex] || 0;
    });
    const categoryScore = categoryAnswers.reduce(
      (sum, score) => sum + score,
      0,
    );
    const maxCategoryScore = categoryQuestions.length * 4;
    return Math.round((categoryScore / maxCategoryScore) * 100);
};
