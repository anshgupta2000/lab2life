import { Activity, Heart, Zap, TestTube } from "lucide-react";

export const programs = [
  {
    title: "Blood Report Analysis",
    description: "Get actionable insights from your lab results",
    icon: TestTube,
    link: "/programs/blood-report",
    gradient: "from-blue-100 via-purple-50 to-pink-100",
    iconColor: "text-blue-600",
  },
  {
    title: "The Sugar Code",
    description: "Reverse diabetes naturally without medication",
    icon: Activity,
    link: "/programs/sugar-code",
    gradient: "from-green-100 via-emerald-50 to-teal-100",
    iconColor: "text-green-600",
  },
  {
    title: "Heart Health",
    description: "Lower cholesterol through lifestyle changes",
    icon: Heart,
    link: "/programs/cholesterol",
    gradient: "from-rose-100 via-pink-50 to-red-100",
    iconColor: "text-rose-600",
  },
  {
    title: "Weight Rewind",
    description: "Sustainable weight loss that lasts",
    icon: Zap,
    link: "/programs/weight-rewind",
    gradient: "from-amber-100 via-yellow-50 to-orange-100",
    iconColor: "text-amber-600",
  },
];
