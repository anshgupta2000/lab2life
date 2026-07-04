"use client";

import { useState } from "react";
import { Share2, Facebook, Twitter, Linkedin, Link, Check } from "lucide-react";

export default function SocialShare({
  title = "Lab2Life - Transform Your Health Through Lab Analysis",
  url = typeof window !== "undefined" ? window.location.href : "",
  description = "Expert-led health programs that bridge the gap between lab results and lifestyle transformation.",
  className = "",
  size = "default", // default, small, large
  position = "relative", // relative, fixed-bottom-right, fixed-bottom-left
}) {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareData = {
    title,
    text: description,
    url,
  };

  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}&hashtags=Lab2Life,HealthTransformation,FunctionalMedicine`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  };

  const handleNativeShare = async () => {
    if (
      navigator.share &&
      navigator.canShare &&
      navigator.canShare(shareData)
    ) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error sharing:", error);
          setShowShareMenu(true);
        }
      }
    } else {
      setShowShareMenu(!showShareMenu);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleSocialShare = (platform) => {
    window.open(
      shareUrls[platform],
      "_blank",
      "width=600,height=400,scrollbars=yes,resizable=yes",
    );
    setShowShareMenu(false);
  };

  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return "text-sm px-3 py-2";
      case "large":
        return "text-lg px-6 py-3";
      default:
        return "text-base px-4 py-2.5";
    }
  };

  const getIconSize = () => {
    switch (size) {
      case "small":
        return "h-4 w-4";
      case "large":
        return "h-6 w-6";
      default:
        return "h-5 w-5";
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case "fixed-bottom-right":
        return "fixed bottom-6 right-20 z-40"; // Positioned to avoid chatbot
      case "fixed-bottom-left":
        return "fixed bottom-6 left-6 z-40";
      default:
        return "relative";
    }
  };

  return (
    <div className={`${getPositionClasses()} ${className}`}>
      {/* Main Share Button */}
      <button
        onClick={handleNativeShare}
        className={`inline-flex items-center gap-2 ${getSizeClasses()} bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:from-purple-600 hover:to-pink-600 transition-all hover:scale-105 font-medium shadow-lg`}
      >
        <Share2 className={getIconSize()} />
        Share
      </button>

      {/* Share Menu */}
      {showShareMenu && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowShareMenu(false)}
          />

          {/* Menu - Adjusted positioning based on component position */}
          <div
            className={`absolute ${position.includes("fixed-bottom") ? "bottom-full mb-2" : "top-full mt-2"} ${position.includes("right") ? "right-0" : "left-0"} w-64 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-purple-100/50 p-4 z-50`}
          >
            <div className="space-y-2">
              {/* Facebook */}
              <button
                onClick={() => handleSocialShare("facebook")}
                className="w-full flex items-center gap-3 p-3 text-left hover:bg-purple-50 rounded-xl transition-colors group"
              >
                <div className="bg-[#1877F2] rounded-full p-2 group-hover:scale-110 transition-transform">
                  <Facebook className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium text-gray-700">
                  Share on Facebook
                </span>
              </button>

              {/* Twitter */}
              <button
                onClick={() => handleSocialShare("twitter")}
                className="w-full flex items-center gap-3 p-3 text-left hover:bg-purple-50 rounded-xl transition-colors group"
              >
                <div className="bg-[#1DA1F2] rounded-full p-2 group-hover:scale-110 transition-transform">
                  <Twitter className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium text-gray-700">
                  Share on Twitter
                </span>
              </button>

              {/* LinkedIn */}
              <button
                onClick={() => handleSocialShare("linkedin")}
                className="w-full flex items-center gap-3 p-3 text-left hover:bg-purple-50 rounded-xl transition-colors group"
              >
                <div className="bg-[#0A66C2] rounded-full p-2 group-hover:scale-110 transition-transform">
                  <Linkedin className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium text-gray-700">
                  Share on LinkedIn
                </span>
              </button>

              {/* Copy Link */}
              <button
                onClick={handleCopyLink}
                className="w-full flex items-center gap-3 p-3 text-left hover:bg-purple-50 rounded-xl transition-colors group"
              >
                <div className="bg-gray-600 rounded-full p-2 group-hover:scale-110 transition-transform">
                  {copied ? (
                    <Check className="h-4 w-4 text-white" />
                  ) : (
                    <Link className="h-4 w-4 text-white" />
                  )}
                </div>
                <span className="font-medium text-gray-700">
                  {copied ? "Link Copied!" : "Copy Link"}
                </span>
              </button>
            </div>

            {/* Share Title */}
            <div className="mt-4 pt-3 border-t border-purple-100">
              <p className="text-sm text-gray-600 font-medium truncate">
                {title}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
