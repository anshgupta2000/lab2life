import {
  FileText,
  Heart,
  Brain,
  Calendar,
  Activity,
  Play,
  Star,
  ShoppingCart,
  ExternalLink,
  Clock,
  TrendingUp,
  Coffee, // Add Coffee icon for smoothies
  Soup, // Add Soup icon (we'll use a different icon)
} from "lucide-react";

export const articles = [
  {
    title: "Understanding Your Complete Blood Count (CBC)",
    description:
      "A comprehensive guide to interpreting CBC results and what they mean for your health",
    category: "Lab Analysis",
    readTime: "8 min",
    date: "Dec 15, 2024",
    image:
      "https://raw.createusercontent.com/eee4fb64-3d64-47b7-af27-51f4d3e9275e/",
    gradient: "from-purple-100 to-pink-100",
    slug: "understanding-complete-blood-count-cbc",
  },
  {
    title: "10 Anti-Inflammatory Foods for Better Health",
    description:
      "Discover powerful foods that naturally reduce inflammation and boost your immunity",
    category: "Nutrition",
    readTime: "5 min",
    date: "Dec 12, 2024",
    image:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
    gradient: "from-green-100 to-teal-100",
    slug: "anti-inflammatory-foods-better-health",
  },
  {
    title: "The Science of Sleep and Recovery",
    description:
      "How quality sleep impacts your metabolic health and immune function",
    category: "Lifestyle",
    readTime: "12 min",
    date: "Dec 10, 2024",
    image:
      "https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
    gradient: "from-blue-100 to-purple-100",
    slug: "science-sleep-recovery",
  },
  {
    title: "Managing Stress for Better Gut Health",
    description:
      "The connection between stress hormones and digestive wellness",
    category: "Mind-Body",
    readTime: "7 min",
    date: "Dec 8, 2024",
    image:
      "https://raw.createusercontent.com/5c60c357-100f-4f14-a6c3-db2a56f09241/",
    gradient: "from-orange-100 to-pink-100",
    slug: "managing-stress-gut-health",
  },
  {
    title: "Cholesterol: The Good, Bad, and Misunderstood",
    description:
      "Breaking down cholesterol myths and understanding what your numbers really mean",
    category: "Heart Health",
    readTime: "10 min",
    date: "Dec 5, 2024",
    image:
      "https://raw.createusercontent.com/d31cfedf-3f1c-4747-8ba7-16a5c1aa8314/",
    gradient: "from-red-100 to-rose-100",
    slug: "cholesterol-good-bad-misunderstood",
  },
];

export const downloads = [
  {
    title: "30-Day Gratitude Journal",
    description:
      "Cultivating Joy Through Appreciation - A comprehensive gratitude practice designed to reduce stress, improve sleep, and boost overall well-being through evidence-based gratitude exercises.",
    type: "Interactive Journal",
    pages: "30+ pages",
    time: "5-10 min daily",
    icon: Heart,
    link: "/downloads/gratitude-journal",
    gradient: "from-pink-100 to-rose-100",
    iconColor: "text-pink-600",
    features: [
      "4 themed weeks of guided prompts",
      "Weekly reflection spaces",
      "Evidence-based lifestyle medicine approach",
      "Printable format available",
    ],
  },
  {
    title: "Healing Smoothie Recipes",
    description:
      "Nutrient-dense smoothie recipes designed to boost energy, support immune function, and promote optimal health with whole food ingredients.",
    type: "Recipe Collection",
    pages: "20+ pages",
    time: "5-10 min prep",
    icon: Coffee,
    link: "/downloads/healing-smoothie-recipes",
    gradient: "from-orange-100 to-yellow-100",
    iconColor: "text-orange-600",
    features: [
      "25+ energizing smoothie recipes",
      "Immune-boosting ingredient combinations",
      "Nutritional benefits guide",
      "Preparation tips and storage",
      "Seasonal ingredient swaps",
    ],
  },
  {
    title: "Nourishing Soup Recipes",
    description:
      "Comfort food that heals - warming, nutrient-rich soup recipes perfect for supporting digestive health and overall wellness.",
    type: "Recipe Collection",
    pages: "25+ pages",
    time: "30-45 min prep",
    icon: Activity, // Using Activity as soup-like icon since Soup might not be available
    link: "/downloads/nourishing-soup-recipes",
    gradient: "from-amber-100 to-orange-100",
    iconColor: "text-amber-600",
    features: [
      "30+ healing soup recipes",
      "Gut-friendly ingredients focus",
      "Anti-inflammatory spice blends",
      "Make-ahead batch cooking tips",
      "Seasonal variation suggestions",
    ],
  },
  {
    title: "Stress Management Toolkit",
    description:
      "Comprehensive collection of evidence-based stress reduction techniques and mindfulness practices for daily use.",
    type: "Practical Guide",
    pages: "20 pages",
    time: "10-15 min daily",
    icon: Brain,
    link: "/downloads/stress-management-toolkit",
    gradient: "from-blue-100 to-purple-100",
    iconColor: "text-blue-600",
    features: [
      "Breathing exercises",
      "Progressive muscle relaxation",
      "Mindfulness techniques",
      "Emergency stress relief methods",
      "Weekly practice schedule",
    ],
  },
  {
    title: "Sleep Optimization Checklist",
    description:
      "Complete guide to improving sleep quality with actionable steps for better rest and recovery.",
    type: "Checklist Guide",
    pages: "15 pages",
    time: "Evening routine",
    icon: Calendar,
    link: "/downloads/sleep-optimization-checklist",
    gradient: "from-indigo-100 to-blue-100",
    iconColor: "text-indigo-600",
    features: [
      "Sleep hygiene checklist",
      "Bedroom optimization guide",
      "Evening routine templates",
      "Sleep tracking methods",
      "Troubleshooting common issues",
    ],
  },
  {
    title: "Anti-Inflammatory Meals Guide",
    description:
      "Simple, delicious recipes and meal planning strategies to reduce inflammation and boost energy naturally.",
    type: "Recipe Guide",
    pages: "25 pages",
    time: "Meal prep",
    icon: Activity,
    link: "/downloads/anti-inflammatory-meals",
    gradient: "from-green-100 to-teal-100",
    iconColor: "text-green-600",
    features: [
      "20+ anti-inflammatory recipes",
      "Weekly meal planning templates",
      "Grocery shopping lists",
      "Ingredient substitution guide",
      "Preparation tips and tricks",
    ],
  },
  {
    title: "Blood Work Interpretation Guide",
    description:
      "Understand your lab results with this comprehensive guide to common blood tests and what they mean for your health.",
    type: "Educational Guide",
    pages: "18 pages",
    time: "Reference guide",
    icon: FileText,
    link: "/downloads/blood-work-guide",
    gradient: "from-red-100 to-pink-100",
    iconColor: "text-red-600",
    features: [
      "Common lab tests explained",
      "Normal vs. optimal ranges",
      "What abnormal results mean",
      "Questions to ask your doctor",
      "Lifestyle factors that affect results",
    ],
  },
];

export const assessments = [
  {
    title: "Metabolic Health Assessment",
    description: "Evaluate your metabolic health markers and risk factors",
    questions: "25 questions",
    time: "5 min",
    icon: Activity,
    link: "/assessments/metabolic-health",
    gradient: "from-purple-100 to-pink-100",
    iconColor: "text-purple-600",
  },
  {
    title: "Stress & Lifestyle Evaluation",
    description: "Assess how stress and lifestyle factors impact your health",
    questions: "30 questions",
    time: "7 min",
    icon: Brain,
    link: "/assessments/stress-lifestyle",
    gradient: "from-blue-100 to-teal-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Digestive Health Questionnaire",
    description: "Identify potential digestive issues and imbalances",
    questions: "20 questions",
    time: "4 min",
    icon: Heart,
    link: "/assessments/digestive-health",
    gradient: "from-green-100 to-emerald-100",
    iconColor: "text-green-600",
  },
  {
    title: "Sleep Quality Assessment",
    description: "Evaluate your sleep patterns and identify improvement areas",
    questions: "15 questions",
    time: "3 min",
    icon: Calendar,
    link: "/assessments/sleep-quality",
    gradient: "from-orange-100 to-pink-100",
    iconColor: "text-orange-600",
  },
];

export const videos = [
  {
    title: "Lab Results Explained: What Your Numbers Mean",
    description:
      "Dr. Shaifali explains how to interpret common lab tests (to be uploaded)",
    duration: "12 min",
    views: "45.2K",
    category: "Education",
    thumbnail:
      "https://images.pexels.com/photos/4167733/pexels-photo-4167733.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
    gradient: "from-purple-100 to-pink-100",
  },
  {
    title: "5-Minute Morning Routine for Better Health",
    description: "Simple habits that make a big difference (to be uploaded)",
    duration: "8 min",
    views: "32.1K",
    category: "Lifestyle",
    thumbnail:
      "https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
    gradient: "from-blue-100 to-teal-100",
  },
  {
    title: "Anti-Inflammatory Cooking Masterclass",
    description: "Learn to prepare healing meals at home (to be uploaded)",
    duration: "25 min",
    views: "28.7K",
    category: "Nutrition",
    thumbnail:
      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
    gradient: "from-green-100 to-emerald-100",
  },
  {
    title: "Stress Management Techniques That Actually Work",
    description:
      "Evidence-based approaches to managing daily stress (to be uploaded)",
    duration: "15 min",
    views: "51.3K",
    category: "Mental Health",
    thumbnail:
      "https://images.pexels.com/photos/3984824/pexels-photo-3984824.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
    gradient: "from-orange-100 to-pink-100",
  },
];

export const books = [
  {
    title: "MindSutra",
    subtitle: "Transforming Woe to Wow",
    description:
      "Mindsutra is the science and skill of creating 'WOW!' in our lives. It is a concept created by the authors, by integrating ancient knowledge of Yogsutra with skills from modern Psychology.",
    author: "Dr. Shaifali Gupta and Dr. Meghna Varma",
    price: "₹249",
    amazonPrice: "$8.99",
    pages: "192 pages",
    rating: "5",
    reviews: "28",
    image:
      "https://ucarecdn.com/f7966aae-f173-494a-8236-4aba917328ea/-/format/auto/",
    amazonLink:
      "https://www.amazon.in/Mindsutra-SHAIFALI-MEGHNA/dp/9393029024/ref=sr_1_1?crid=U24HS8OPKLFZ&dib=eyJ2IjoiMSJ9.kT4YaftNdJQCHz1hq22d9mUVD_pDRNsLD75w5kA92Obtg_b_gHgqdQ-0pIOCsBjF-_Q3HAWT1J-L5PRpR2T8xxQ-a6mxDqmHAkDQz0LfmwtDh65BubmXgLWQJAyZCorw-QDDMHg5i2LFhREgVitbghPZzbyy8OwXL8qdndXy-G86E_bHy1rEjSy9dmLORrC5N980PxrhqVfCufJ3PqQwrF6M1yxMHXGXfsshPpOIpdc.ahgPF-_AtjdNdzFgGJJeCxlIjQWzH2Pye5VR-hYV6FE&dib_tag=se&keywords=mindsutra&qid=1756623106&sprefix=mindsutra%2Caps%2C299&sr=8-1",
    type: "Digital + Physical",
    category: "Health Guide",
    gradient: "from-purple-100 to-pink-100",
  },
];
