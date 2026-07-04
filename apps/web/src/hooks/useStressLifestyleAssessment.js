import { useState } from "react";
import { questions } from "@/data/stressLifestyleAssessmentData";

export function useStressLifestyleAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [isStarted, setIsStarted] = useState(false);

  const startAssessment = () => setIsStarted(true);

  const handleAnswer = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: value,
    }));
  };

  const calculateResults = async () => {
    const score = Object.values(answers).reduce((sum, value) => sum + value, 0);
    setTotalScore(score);

    // Submit to backend
    try {
      await fetch("/api/health-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "stress-lifestyle",
          answers: answers,
          score: score,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error("Error submitting assessment:", error);
    }

    setShowResults(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return {
    currentQuestion,
    answers,
    showResults,
    totalScore,
    isStarted,
    startAssessment,
    handleAnswer,
    nextQuestion,
    prevQuestion,
  };
}
