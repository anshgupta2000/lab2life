import {
  Star,
  TestTube,
  Activity,
  Heart,
  Zap,
  Shield,
  Brain,
  Stethoscope,
  Flower2,
} from "lucide-react";

export const programs = [
  // Tier 1: Quick Health Check
  {
    title: "Decode Your Blood Report",
    description:
      "Professional blood work analysis with actionable lifestyle recommendations",
    fullDescription:
      "Perfect for healthy individuals seeking preventive insights. Get expert interpretation of your blood work with specific, actionable lifestyle recommendations to optimize your health markers.",
    icon: TestTube,
    link: "/programs/blood-report",
    duration: "4 weeks",
    category: "Quick Health Check",
    gradient: "from-blue-100 via-purple-50 to-pink-100",
    iconColor: "text-blue-600",
    price: "₹1,500",
    isHealthy: true,
    tier: 1,
    features: [
      "Lab Analysis",
      "Lifestyle Report",
      "Video Consultation",
      "Action Plan",
    ],
  },

  // Tier 3: Targeted Solutions (12-24 weeks)
  {
    title: "The Sugar Code - Diabetes Management",
    description:
      "Master your blood sugar naturally and reverse Type 2 diabetes without medication dependency",
    fullDescription:
      "Comprehensive diabetes management program using evidence-based nutrition protocols, lifestyle modifications, and continuous glucose monitoring to naturally balance blood sugar levels and reverse insulin resistance.",
    icon: Activity,
    link: "/programs/sugar-code",
    duration: "12-24 weeks",
    category: "Metabolic Health",
    gradient: "from-green-100 via-emerald-50 to-teal-100",
    iconColor: "text-green-600",
    price: "₹15,000 - ₹30,000",
    tier: 3,
    features: [
      "CGM Insights",
      "Meal Planning",
      "Exercise Protocol",
      "Monthly Reviews",
    ],
  },
  {
    title: "Heart Health Optimization",
    description:
      "Reduce cholesterol and improve cardiovascular markers naturally",
    fullDescription:
      "Comprehensive program to optimize cholesterol levels, improve heart rate variability, and reduce cardiovascular risk through evidence-based lifestyle interventions.",
    icon: Heart,
    link: "/programs/cholesterol",
    duration: "12-24 weeks",
    category: "Cardiovascular Health",
    gradient: "from-rose-100 via-pink-50 to-red-100",
    iconColor: "text-rose-600",
    price: "Contact for Pricing",
    tier: 3,
    features: [
      "Lipid Panel Tracking",
      "Heart-Healthy Recipes",
      "Exercise Prescription",
      "Stress Reduction",
    ],
  },
  {
    title: "She Thrives",
    description:
      "From hormonal chaos to confident living - comprehensive women's health optimization",
    fullDescription:
      "Empowers women to take control of their hormonal health. From irregular cycles and insulin resistance in PCOS, to hot flashes, mood shifts, and bone health in menopause, this package provides tailored investigations and lifestyle interventions to help you not just survive — but thrive.",
    icon: Flower2,
    link: "/programs/she-thrives",
    duration: "12-24 weeks",
    category: "Women's Health",
    gradient: "from-pink-100 via-rose-50 to-purple-100",
    iconColor: "text-pink-600",
    price: "Contact for Pricing",
    tier: 3,
    features: [
      "Hormone Testing",
      "PCOS Management",
      "Menopause Support",
      "Cycle Optimization",
      "Mood Balance",
      "Bone Health",
    ],
  },
  {
    title: "Sustainable Weight Management",
    description:
      "Build lasting habits for healthy weight maintenance and metabolic health",
    fullDescription:
      "Holistic weight management focusing on metabolic health, sustainable habits, and long-term lifestyle changes rather than restrictive dieting approaches.",
    icon: Zap,
    link: "/programs/weight-rewind",
    duration: "12-24 weeks",
    category: "Weight & Metabolism",
    gradient: "from-amber-100 via-yellow-50 to-orange-100",
    iconColor: "text-amber-600",
    price: "Contact for Pricing",
    tier: 3,
    features: [
      "Body Composition Analysis",
      "Habit Coaching",
      "Metabolic Testing",
      "Meal Prep Guidance",
    ],
  },
  {
    title: "Digestive Health Reset",
    description:
      "Restore gut health and optimize microbiome for better digestion and immunity",
    fullDescription:
      "Comprehensive gut health program addressing digestive issues, microbiome imbalances, and food sensitivities through personalized nutrition and lifestyle protocols.",
    icon: Shield,
    link: "/programs/gut-check",
    duration: "12-24 weeks",
    category: "Digestive Health",
    gradient: "from-emerald-100 via-green-50 to-lime-100",
    iconColor: "text-emerald-600",
    price: "Contact for Pricing",
    tier: 3,
    features: [
      "Microbiome Testing",
      "Elimination Protocol",
      "Gut-Healing Foods",
      "Digestive Support",
    ],
  },
  {
    title: "Inflammation & Immunity Protocol",
    description:
      "Reduce chronic inflammation and strengthen immune function naturally",
    fullDescription:
      "Targeted program to address chronic inflammation, optimize immune function, and reduce inflammatory markers through anti-inflammatory nutrition and lifestyle strategies.",
    icon: Brain,
    link: "/programs/inflammation",
    duration: "12-24 weeks",
    category: "Immune Health",
    gradient: "from-purple-100 via-violet-50 to-indigo-100",
    iconColor: "text-purple-600",
    price: "Contact for Pricing",
    tier: 3,
    features: [
      "Inflammatory Marker Testing",
      "Anti-Inflammatory Protocols",
      "Immune Support",
      "Recovery Planning",
    ],
  },
  {
    title: "Stress & Mental Wellness",
    description:
      "Evidence-based stress management and mental wellness optimization",
    fullDescription:
      "Comprehensive mental wellness program combining stress reduction techniques, sleep optimization, and cognitive behavioral strategies for improved mental health.",
    icon: Stethoscope,
    link: "/programs/mind-reset",
    duration: "12-24 weeks",
    category: "Mental Wellness",
    gradient: "from-cyan-100 via-sky-50 to-blue-100",
    iconColor: "text-cyan-600",
    price: "Contact for Pricing",
    tier: 3,
    features: [
      "Stress Assessment",
      "Mindfulness Training",
      "Sleep Optimization",
      "Cognitive Strategies",
    ],
  },
  {
    title: "Oro-Facial Pain Management",
    description:
      "Comprehensive approach to diagnosing and managing head, face and neck pain through lifestyle medicine",
    fullDescription:
      "Specialized program addressing oro-facial pain through scientific understanding, stress management, sleep optimization, and personalized self-care strategies.",
    icon: Activity,
    link: "/programs/pain-decoder",
    duration: "12-24 weeks",
    category: "Pain Management",
    gradient: "from-pink-100 via-rose-50 to-red-100",
    iconColor: "text-pink-600",
    price: "Contact for Pricing",
    tier: 3,
    features: [
      "Pain Assessment",
      "Stress-Pain Connection",
      "Sleep Therapy",
      "Lifestyle Modifications",
    ],
  },
  {
    title: "Snoring & Sleep Apnea Management",
    description:
      "Comprehensive approach to managing snoring and obstructive sleep apnea through lifestyle interventions",
    fullDescription:
      "Specialized program addressing snoring and obstructive sleep apnea through lifestyle modifications, sleep hygiene optimization, breathing exercises, and holistic approaches to improve sleep quality and breathing patterns.",
    icon: Brain,
    link: "/programs/sleep-apnea",
    duration: "12-24 weeks",
    category: "Sleep Medicine",
    gradient: "from-indigo-100 via-blue-50 to-purple-100",
    iconColor: "text-indigo-600",
    price: "Contact for Pricing",
    tier: 3,
    features: [
      "Sleep Assessment",
      "Breathing Techniques",
      "Lifestyle Modifications",
      "Sleep Hygiene",
    ],
  },

  // Moved to end: Complete Transformation
  {
    title: "Reset & Rise",
    description:
      "Complete 3-month transformation program combining lifestyle medicine with ACT therapy",
    fullDescription:
      "Our transformation program addressing body, mind, and spirit through evidence-based lifestyle medicine, ACT therapy, and personalized coaching for lasting change.",
    icon: Star,
    link: "/programs/reset-and-rise",
    duration: "1-3 months",
    category: "Complete Transformation",
    gradient: "from-teal-100 via-purple-100 to-orange-100",
    iconColor: "text-teal-600",
    price: "₹15,000 - ₹30,000",
    tier: 2,
    features: [
      "ACT Therapy",
      "Lab Analysis",
      "1:1 Coaching",
      "24/7 Support",
      "Nutrition Plans",
      "Stress Management",
    ],
  },
];
