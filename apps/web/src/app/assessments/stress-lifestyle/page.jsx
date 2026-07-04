"use client";

import { useStressLifestyleAssessment } from "@/hooks/useStressLifestyleAssessment";
import { questions } from "@/data/stressLifestyleAssessmentData";
import AssessmentLanding from "@/components/assessments/stress-lifestyle/AssessmentLanding";
import AssessmentQuestionnaire from "@/components/assessments/stress-lifestyle/AssessmentQuestionnaire";
import AssessmentResults from "@/components/assessments/stress-lifestyle/AssessmentResults";

export default function StressLifestyleAssessment() {
  const {
    currentQuestion,
    answers,
    showResults,
    totalScore,
    isStarted,
    startAssessment,
    handleAnswer,
    nextQuestion,
    prevQuestion,
  } = useStressLifestyleAssessment();

  if (!isStarted) {
    return <AssessmentLanding onStart={startAssessment} />;
  }

  if (showResults) {
    return (
      <AssessmentResults
        totalScore={totalScore}
        questions={questions}
        answers={answers}
      />
    );
  }

  return (
    <AssessmentQuestionnaire
      currentQuestion={currentQuestion}
      questions={questions}
      answers={answers}
      handleAnswer={handleAnswer}
      prevQuestion={prevQuestion}
      nextQuestion={nextQuestion}
    />
  );
}
