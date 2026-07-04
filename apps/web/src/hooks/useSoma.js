"use client";

import { useState, useEffect, useCallback } from "react";
import {
  contextQuotes,
  welcomeMessages,
  ctaSelectors,
  healthTips,
  miniChallenges,
  personalizedInsights,
  achievements,
} from "@/data/somaData";

const isElementVisible = (element) => {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  return rect.top < windowHeight * 0.8 && rect.bottom > windowHeight * 0.2;
};

// Enhanced user engagement tracking
const trackSomaInteraction = (action, context, content = null) => {
  try {
    const interaction = {
      action,
      context,
      content,
      timestamp: new Date().toISOString(),
      url: window.location.pathname,
    };

    // Store in localStorage for analytics
    const interactions = JSON.parse(
      localStorage.getItem("soma-interactions") || "[]",
    );
    interactions.push(interaction);

    // Keep only last 100 interactions to prevent storage bloat
    if (interactions.length > 100) {
      interactions.splice(0, interactions.length - 100);
    }

    localStorage.setItem("soma-interactions", JSON.stringify(interactions));

    // Could also send to analytics endpoint here
    // fetch('/api/analytics/soma', { method: 'POST', body: JSON.stringify(interaction) });
  } catch (error) {
    console.log("Soma tracking error:", error);
  }
};

// Achievement system
const checkAndUnlockAchievements = (interactions) => {
  const unlockedAchievements = JSON.parse(
    localStorage.getItem("soma-achievements") || "[]",
  );
  const newAchievements = [];

  // First connection
  if (
    interactions.length === 1 &&
    !unlockedAchievements.includes("first-connection")
  ) {
    newAchievements.push("first-connection");
  }

  // Curious explorer (5+ clicks)
  if (
    interactions.length >= 5 &&
    !unlockedAchievements.includes("curious-explorer")
  ) {
    newAchievements.push("curious-explorer");
  }

  // Wellness enthusiast (15+ clicks)
  if (
    interactions.length >= 15 &&
    !unlockedAchievements.includes("wellness-enthusiast")
  ) {
    newAchievements.push("wellness-enthusiast");
  }

  // Consistency master (interactions on 3+ different days)
  const uniqueDays = new Set(
    interactions.map((i) => i.timestamp.split("T")[0]),
  );
  if (
    uniqueDays.size >= 3 &&
    !unlockedAchievements.includes("consistency-master")
  ) {
    newAchievements.push("consistency-master");
  }

  // Time-based achievements
  const now = new Date();
  const hour = now.getHours();
  if (hour < 9 && !unlockedAchievements.includes("early-bird")) {
    newAchievements.push("early-bird");
  }
  if (hour >= 22 && !unlockedAchievements.includes("night-owl")) {
    newAchievements.push("night-owl");
  }

  // Save new achievements
  if (newAchievements.length > 0) {
    const allAchievements = [...unlockedAchievements, ...newAchievements];
    localStorage.setItem("soma-achievements", JSON.stringify(allAchievements));
  }

  return newAchievements;
};

export function useSoma() {
  const [showQuote, setShowQuote] = useState(false);
  const [currentQuote, setCurrentQuote] = useState("");
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [currentContext, setCurrentContext] = useState("general");
  const [isGlowing, setIsGlowing] = useState(false);
  const [hasBeenIntroduced, setHasBeenIntroduced] = useState(false);
  const [showWelcomeSequence, setShowWelcomeSequence] = useState(false);
  const [welcomeStep, setWelcomeStep] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showAchievement, setShowAchievement] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState("");
  const [interactionCount, setInteractionCount] = useState(0);

  // Enhanced context detection
  const detectContext = useCallback(() => {
    if (typeof window === "undefined") return "general";

    const pathname = window.location.pathname;
    const scroll = window.scrollY;
    const windowHeight = window.innerHeight;

    // URL-based context
    if (pathname.includes("/assessment")) return "assessment";
    if (
      pathname.includes("/get-in-touch") ||
      pathname.includes("/consultation")
    )
      return "consultation";
    if (pathname.includes("/book")) return "book-test";
    if (pathname.includes("/programs")) return "programs";

    // Enhanced homepage context detection
    if (pathname === "/") {
      if (scroll < windowHeight * 0.3) return "hero";

      // Better section detection with valid selectors only
      const sections = [
        {
          selectors: ['[data-section="programs"]', ".programs-section"],
          context: "programs",
        },
        {
          selectors: [
            '[data-section="testimonials"]',
            ".testimonials-section",
            ".social-proof",
          ],
          context: "testimonials",
        },
        {
          selectors: ['[data-section="cta"]', ".cta-section"],
          context: "cta",
        },
      ];

      for (let section of sections) {
        for (let selector of section.selectors) {
          try {
            const element = document.querySelector(selector);
            if (element && isElementVisible(element)) {
              return section.context;
            }
          } catch (error) {
            console.log("Selector error:", selector, error);
            continue;
          }
        }
      }

      // Content-based detection with programmatic text checking
      const visibleHeaders = Array.from(
        document.querySelectorAll("h1, h2, h3, h4"),
      ).filter((h) => isElementVisible(h));

      for (let header of visibleHeaders) {
        const text = header.textContent?.toLowerCase() || "";
        if (text.includes("program") || text.includes("signature"))
          return "programs";
        if (
          text.includes("result") ||
          text.includes("testimonial") ||
          text.includes("patient")
        )
          return "testimonials";
        if (
          text.includes("ready") ||
          text.includes("transform") ||
          text.includes("start")
        )
          return "cta";
      }

      // Additional check for sections containing CTA buttons
      const ctaButtons = Array.from(
        document.querySelectorAll("button, a"),
      ).filter((btn) => {
        const text = btn.textContent?.toLowerCase() || "";
        return (
          text.includes("start") ||
          text.includes("begin") ||
          text.includes("get started")
        );
      });

      for (let button of ctaButtons) {
        if (isElementVisible(button)) {
          return "cta";
        }
      }
    }

    return "general";
  }, []);

  const findNearestCTA = useCallback(() => {
    if (typeof window === "undefined") return { x: 100, y: 100 };

    const ctaElements = ctaSelectors.flatMap((selector) =>
      Array.from(document.querySelectorAll(selector)),
    );

    // Responsive default positioning
    const isMobile = window.innerWidth <= 768;
    const defaultPosition = {
      x: isMobile ? window.innerWidth - 80 : window.innerWidth * 0.85,
      y: isMobile ? window.innerHeight - 120 : window.innerHeight * 0.3,
    };

    if (ctaElements.length === 0) return defaultPosition;

    const viewportCenter = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    let bestCTA = null;
    let bestScore = -1;

    ctaElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const elementCenter = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
        const distance = Math.sqrt(
          Math.pow(elementCenter.x - viewportCenter.x, 2) +
            Math.pow(elementCenter.y - viewportCenter.y, 2),
        );

        // Enhanced priority system
        let priority = 1;
        const href = element.getAttribute("href") || "";
        const text = element.textContent?.toLowerCase() || "";

        if (href.includes("assessment") || text.includes("assessment"))
          priority = 4;
        else if (href.includes("consultation") || text.includes("consultation"))
          priority = 3;
        else if (
          href.includes("programs") ||
          text.includes("start") ||
          text.includes("begin")
        )
          priority = 2;

        const score = priority * 1000 - distance;
        if (score > bestScore) {
          bestScore = score;
          bestCTA = element;
        }
      }
    });

    if (bestCTA) {
      const rect = bestCTA.getBoundingClientRect();
      const margin = isMobile ? 20 : 30;
      return {
        x: Math.max(60, Math.min(window.innerWidth - 120, rect.right + margin)),
        y: Math.max(
          60,
          Math.min(window.innerHeight - 120, rect.top + rect.height / 2 - 40),
        ),
      };
    }

    return defaultPosition;
  }, []);

  // Load saved data and initialize
  useEffect(() => {
    if (typeof window !== "undefined") {
      const introduced = localStorage.getItem("soma-introduced") === "true";
      const minimized = localStorage.getItem("soma-minimized") === "true";
      const interactions = JSON.parse(
        localStorage.getItem("soma-interactions") || "[]",
      );

      setHasBeenIntroduced(introduced);
      setIsMinimized(minimized);
      setInteractionCount(interactions.length);

      // Shorter welcome sequence - only show if not introduced
      if (!introduced && !minimized) {
        setTimeout(() => setShowWelcomeSequence(true), 2000);
      }
    }
  }, []);

  // Update positioning and context
  useEffect(() => {
    const updatePosition = () => {
      setCurrentContext(detectContext());
      setPosition(findNearestCTA());
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition);
    window.addEventListener("resize", updatePosition);
    const interval = setInterval(updatePosition, 8000); // Slightly longer interval

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      clearInterval(interval);
    };
  }, [detectContext, findNearestCTA]);

  // Glow effect
  useEffect(() => {
    if (isMinimized) return;

    const glowInterval = setInterval(() => {
      if (!isHovered && !showQuote) {
        setIsGlowing(true);
        setTimeout(() => setIsGlowing(false), 2000);
      }
    }, 20000); // Less frequent glowing

    return () => clearInterval(glowInterval);
  }, [isHovered, showQuote, isMinimized]);

  // Welcome sequence management
  useEffect(() => {
    if (showWelcomeSequence) {
      setCurrentQuote(welcomeMessages[welcomeStep]);
      setShowQuote(true);
    }
  }, [showWelcomeSequence, welcomeStep]);

  // Enhanced click handler with personalization and achievements
  const handleSomaClick = () => {
    const interactions = JSON.parse(
      localStorage.getItem("soma-interactions") || "[]",
    );

    if (showWelcomeSequence) {
      const nextStep = welcomeStep + 1;
      if (nextStep < welcomeMessages.length) {
        setWelcomeStep(nextStep);
        trackSomaInteraction(
          "welcome-progress",
          currentContext,
          `step-${nextStep}`,
        );
      } else {
        localStorage.setItem("soma-introduced", "true");
        setHasBeenIntroduced(true);
        setShowWelcomeSequence(false);
        setShowQuote(false);
        trackSomaInteraction("welcome-completed", currentContext);
      }
    } else {
      // Personalized content selection
      let selectedMessage;
      const randomChoice = Math.random();

      // Show personalized insights more often for engaged users
      if (interactions.length >= 10 && randomChoice < 0.2) {
        selectedMessage =
          personalizedInsights[
            Math.floor(Math.random() * personalizedInsights.length)
          ];
        trackSomaInteraction("click", currentContext, "personalized-insight");
      } else if (randomChoice < 0.4) {
        // Contextual quotes
        const quotes = contextQuotes[currentContext] || contextQuotes.general;
        selectedMessage = quotes[Math.floor(Math.random() * quotes.length)];
        trackSomaInteraction("click", currentContext, "contextual-quote");
      } else if (randomChoice < 0.7) {
        // Health tips
        selectedMessage =
          healthTips[Math.floor(Math.random() * healthTips.length)];
        trackSomaInteraction("click", currentContext, "health-tip");
      } else {
        // Mini challenges
        selectedMessage =
          miniChallenges[Math.floor(Math.random() * miniChallenges.length)];
        trackSomaInteraction("click", currentContext, "mini-challenge");
      }

      setCurrentQuote(selectedMessage);
      setShowQuote(true);
      setTimeout(() => setShowQuote(false), 8000);

      // Check for achievements
      const newAchievements = checkAndUnlockAchievements([
        ...interactions,
        {
          action: "click",
          context: currentContext,
          timestamp: new Date().toISOString(),
        },
      ]);

      if (newAchievements.length > 0) {
        const achievement = newAchievements[0];
        setCurrentAchievement(achievements[achievement]);
        setShowAchievement(true);
        setTimeout(() => setShowAchievement(false), 5000);
      }
    }

    setInteractionCount((prev) => prev + 1);
    setIsGlowing(true);
    setTimeout(() => setIsGlowing(false), 2000);

    if (!hasBeenIntroduced) {
      localStorage.setItem("soma-introduced", "true");
      setHasBeenIntroduced(true);
      setShowWelcomeSequence(false);
    }
  };

  const handleMinimize = () => {
    setIsMinimized(true);
    setShowQuote(false);
    localStorage.setItem("soma-minimized", "true");
    trackSomaInteraction("minimize", currentContext);
  };

  const handleRestore = () => {
    setIsMinimized(false);
    localStorage.setItem("soma-minimized", "false");
    trackSomaInteraction("restore", currentContext);
  };

  const resetWelcome = () => {
    localStorage.removeItem("soma-introduced");
    localStorage.removeItem("soma-minimized");
    setHasBeenIntroduced(false);
    setIsMinimized(false);
    setShowWelcomeSequence(true);
    setWelcomeStep(0);
    trackSomaInteraction("reset-welcome", currentContext);
  };

  return {
    showQuote,
    currentQuote,
    position,
    isHovered,
    isGlowing,
    showWelcomeSequence,
    welcomeStep,
    isMinimized,
    showAchievement,
    currentAchievement,
    interactionCount,
    setIsHovered,
    setIsGlowing,
    handleSomaClick,
    handleMinimize,
    handleRestore,
    resetWelcome,
  };
}
