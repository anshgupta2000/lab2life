import { useState } from "react";
import { recipes, allRecipes } from "@/data/nourishing-soup-recipes";

export function useNourishingSoupRecipes() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const getActiveRecipes = () => {
    switch (activeTab) {
      case "healingBroths":
        return recipes.healingBroths;
      case "antiInflammatory":
        return recipes.antiInflammatory;
      case "immuneBoosting":
        return recipes.immuneBoosting;
      case "digestiveSupport":
        return recipes.digestiveSupport;
      case "batchCooking":
        return recipes.batchCooking;
      default:
        return allRecipes;
    }
  };

  const handleDownload = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Subscribe to newsletter first
      const newsletterResponse = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          name,
          source: "soup_recipes_download",
        }),
      });

      if (!newsletterResponse.ok) {
        const data = await newsletterResponse.json();
        throw new Error(data.error || "Failed to process request");
      }

      setIsSubscribed(true);

      // Trigger download (in production, this would be an actual PDF file)
      setTimeout(() => {
        console.log("Download would start here");
      }, 1000);
    } catch (error) {
      console.error("Error:", error);
      setError(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    name,
    setName,
    phone,
    setPhone,
    isSubscribed,
    isLoading,
    error,
    activeTab,
    setActiveTab,
    getActiveRecipes,
    handleDownload,
  };
}
