"use client";

import HeroSection from "../../../components/sleep-checklist/HeroSection";
import IntroductionSection from "../../../components/sleep-checklist/IntroductionSection";
import SleepEnvironmentSection from "../../../components/sleep-checklist/SleepEnvironmentSection";
import SleepScheduleSection from "../../../components/sleep-checklist/SleepScheduleSection";
import DaytimeHabitsSection from "../../../components/sleep-checklist/DaytimeHabitsSection";
import SleepTrackingSection from "../../../components/sleep-checklist/SleepTrackingSection";
import ProfessionalHelpSection from "../../../components/sleep-checklist/ProfessionalHelpSection";
import ContactSection from "../../../components/sleep-checklist/ContactSection";
import PrintStyles from "../../../components/sleep-checklist/PrintStyles";


export default function SleepOptimizationChecklistPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <HeroSection />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="space-y-12">
          <IntroductionSection />
          <SleepEnvironmentSection />
          <SleepScheduleSection />
          <DaytimeHabitsSection />
          <SleepTrackingSection />
          <ProfessionalHelpSection />
          <ContactSection />
        </div>
      </div>

      <PrintStyles />
    </div>
  );
}
