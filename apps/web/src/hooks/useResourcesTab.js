import { useState, useEffect } from "react";

export function useResourcesTab() {
  const [activeTab, setActiveTab] = useState("articles");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const tab = urlParams.get("tab");
      if (
        tab &&
        ["articles", "downloads", "assessments", "videos", "books"].includes(
          tab,
        )
      ) {
        setActiveTab(tab);
      }
    }
  }, []);

  return [activeTab, setActiveTab];
}
