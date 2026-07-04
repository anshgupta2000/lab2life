"use client";

import { Loader2 } from "lucide-react";

export default function LoadingButton({
  loading = false,
  disabled = false,
  children,
  loadingText = "Loading...",
  className = "",
  variant = "primary", // primary, secondary, outline
  size = "default", // small, default, large
  type = "button",
  onClick,
  icon: Icon,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#2E7D32] text-white hover:bg-[#00796B] focus:ring-teal-500 shadow-lg",
    secondary:
      "bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-500",
    outline:
      "border-2 border-teal-200 bg-white/50 text-gray-700 hover:border-teal-300 hover:bg-white/70 focus:ring-teal-500",
    success:
      "bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 focus:ring-green-500 shadow-lg",
    danger:
      "bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 focus:ring-red-500 shadow-lg",
  };

  const sizes = {
    small: "px-3 py-2 text-sm",
    default: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg",
  };

  const iconSizes = {
    small: "h-4 w-4",
    default: "h-5 w-5",
    large: "h-6 w-6",
  };

  const isDisabled = loading || disabled;

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className} ${
        loading ? "relative" : ""
      }`}
      {...props}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className={`animate-spin ${iconSizes[size]}`} />
        </div>
      )}

      <div className={loading ? "opacity-0" : "opacity-100"}>
        {loading ? (
          <>
            <Loader2 className={`${iconSizes[size]} mr-2 animate-spin`} />
            {loadingText}
          </>
        ) : (
          <>
            {Icon && <Icon className={`${iconSizes[size]} mr-2`} />}
            {children}
          </>
        )}
      </div>
    </button>
  );
}
