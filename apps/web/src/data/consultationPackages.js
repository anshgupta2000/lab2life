import {
  FileText,
  Video,
  Star,
  Calendar,
  MessageCircle,
  Clock,
} from "lucide-react";

export const consultationPackages = [
  {
    id: "blood-report-decode",
    title: "Decode Your Blood Report",
    description:
      "Free professional blood work analysis with actionable lifestyle recommendations",
    fullDescription:
      "Get expert interpretation of your lab results with key findings highlighted and basic recommendations. Perfect for understanding what your numbers mean - completely free!",
    icon: FileText,
    duration: "15-20 minutes",
    delivery: "Written report + video consultation",
    price: 0,
    originalPrice: 1500,
    savings: 1500,
    gradient: "from-green-100 via-emerald-50 to-teal-100",
    iconColor: "text-green-600",
    features: [
      "Complete lab report interpretation",
      "Key findings summary",
      "Lifestyle recommendations",
      "15-minute video consultation",
      "Written summary report",
      "Email support for 7 days",
    ],
    deliveryTime: "24-48 hours",
    bestFor: "Healthy individuals seeking preventive insights",
    popular: true,
    badge: "Free",
    isFree: true,
  },
  {
    id: "reset-and-rise",
    title: "Reset & Rise Program",
    description: "Complete 3-month transformation program with ACT therapy",
    fullDescription:
      "Our flagship transformation program addressing body, mind, and spirit through evidence-based lifestyle medicine, ACT therapy, and personalized coaching for lasting change.",
    icon: Star,
    duration: "1-3 months",
    delivery: "Complete transformation program",
    price: 15000,
    originalPrice: 30000,
    savings: 15000,
    gradient: "from-teal-100 via-purple-100 to-orange-100",
    iconColor: "text-teal-600",
    features: [
      "ACT Therapy sessions",
      "Complete lab analysis",
      "1:1 personal coaching",
      "24/7 support access",
      "Personalized nutrition plans",
      "Stress management protocols",
      "Evidence-based lifestyle medicine",
      "Lasting transformation focus",
    ],
    deliveryTime: "Immediate enrollment",
    bestFor: "Complete health transformation journey",
    popular: false,
    badge: "Flagship ⭐",
  },
  {
    id: "targeted-solutions",
    title: "Targeted Health Solutions",
    description:
      "Specialized 12-24 week programs for specific health conditions",
    fullDescription:
      "Choose from our specialized programs including diabetes management, heart health, women's health, weight management, digestive health, and more. Each program is tailored to address specific health concerns.",
    icon: Video,
    duration: "12-24 weeks",
    delivery: "Specialized program consultation",
    price: 15000,
    originalPrice: 30000,
    savings: 15000,
    gradient: "from-purple-100 via-violet-50 to-pink-100",
    iconColor: "text-purple-600",
    features: [
      "Specialized program selection",
      "Condition-specific protocols",
      "Expert consultation",
      "Personalized treatment plans",
      "Regular monitoring & reviews",
      "Evidence-based interventions",
      "Long-term support",
      "Targeted health outcomes",
    ],
    deliveryTime: "Program enrollment",
    bestFor: "Specific health conditions (diabetes, heart health, etc.)",
    popular: false,
    badge: "Specialized Programs",
    programs: [
      "Sugar Code - Diabetes Management",
      "Heart Health Optimization",
      "She Thrives - Women's Health",
      "Sustainable Weight Management",
      "Digestive Health Reset",
      "Inflammation & Immunity Protocol",
      "Stress & Mental Wellness",
      "Oro-Facial Pain Management",
    ],
  },
];

export const consultationFeatures = [
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Get your analysis within 24-48 hours",
  },
  {
    icon: Video,
    title: "Video Consultations",
    description: "Face-to-face consultation with our experts",
  },
  {
    icon: MessageCircle,
    title: "Ongoing Support",
    description: "Email support included with every package",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description: "Book consultations at your convenience",
  },
];

export const upsellPrograms = [
  {
    title: "Based on your consultation, we may recommend:",
    programs: [
      "Reset & Rise (Complete Transformation)",
      "Sugar Code (Diabetes Management)",
      "Heart Health Optimization",
      "Digestive Health Reset",
      "Weight Management Program",
    ],
  },
];

export const consultationProcess = [
  {
    step: 1,
    title: "Upload Your Reports",
    description: "Upload your lab reports for free - no payment required",
    icon: FileText,
  },
  {
    step: 2,
    title: "Choose Consultation",
    description: "Select the consultation package that fits your needs",
    icon: Calendar,
  },
  {
    step: 3,
    title: "Get Analysis",
    description: "Receive detailed analysis and personalized recommendations",
    icon: Video,
  },
  {
    step: 4,
    title: "Transform Your Health",
    description: "Follow recommendations or join our transformation programs",
    icon: Star,
  },
];
