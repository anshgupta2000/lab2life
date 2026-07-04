export default function BrandName({ className = "", size = "large" }) {
  const sizeClasses = {
    small: "text-xl",
    medium: "text-2xl",
    large: "text-3xl",
    xlarge: "text-4xl",
  };

  return (
    <div
      className={`font-bold bg-gradient-to-r from-teal-600 to-cyan-600 text-transparent bg-clip-text ${sizeClasses[size]} ${className}`}
    >
      LAB2LIFE
    </div>
  );
}
