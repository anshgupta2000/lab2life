"use client";

import { useState, useEffect, useRef } from "react";

export default function OptimizedImage({
  src,
  alt,
  width = 400,
  height = 250,
  className = "",
  quality = 85,
  format = "webp",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  placeholder = "blur",
  blurDataURL = "",
  onLoad = () => {},
  onError = () => {},
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState("");
  const imgRef = useRef(null);

  // Generate optimized image URL with WebP fallback
  const getOptimizedUrl = (originalSrc, isWebP = true) => {
    const targetFormat = isWebP ? "webp" : "jpg";

    // Handle different image providers
    if (originalSrc.includes("pexels.com")) {
      // Pexels optimization
      const baseUrl = originalSrc.split("?")[0];
      return `${baseUrl}?auto=compress&cs=tinysrgb&w=${width}&h=${height}&dpr=2&fm=${targetFormat}`;
    }

    if (originalSrc.includes("ucarecdn.com")) {
      // UploadCare optimization - enhanced with WebP
      const baseUrl = originalSrc.split("/-/")[0];
      return `${baseUrl}/-/format/${targetFormat}/-/quality/${quality}/-/resize/${width}x${height}/-/smart/-/progressive/yes/`;
    }

    if (originalSrc.includes("unsplash.com")) {
      // Unsplash optimization
      return `${originalSrc}&w=${width}&h=${height}&q=${quality}&fm=${targetFormat}&auto=format`;
    }

    if (originalSrc.includes("createusercontent.com")) {
      // Anything platform images
      return `${originalSrc}?format=${targetFormat}&quality=${quality}&width=${width}&height=${height}`;
    }

    // Default optimization for other providers
    return originalSrc;
  };

  // Create srcSet for responsive images
  const createSrcSet = (originalSrc) => {
    const sizes = [
      { width: Math.round(width * 0.5), density: "1x" },
      { width: width, density: "2x" },
      { width: Math.round(width * 1.5), density: "3x" },
    ];

    return sizes
      .map((size) => {
        const webpUrl = getOptimizedUrl(
          originalSrc.replace(`w=${width}`, `w=${size.width}`),
          true,
        );
        return `${webpUrl} ${size.density}`;
      })
      .join(", ");
  };

  const webpSrc = getOptimizedUrl(src, true);
  const fallbackSrc = getOptimizedUrl(src, false);
  const srcSet = createSrcSet(src);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority) {
      setCurrentSrc(webpSrc);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !currentSrc) {
            setCurrentSrc(webpSrc);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: "50px",
        threshold: 0.1,
      },
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [webpSrc, priority, currentSrc]);

  const handleLoad = (e) => {
    setIsLoading(false);
    onLoad(e);
  };

  const handleError = (e) => {
    setIsLoading(false);
    setHasError(true);
    onError(e);

    // Try fallback format if WebP fails
    if (currentSrc.includes("webp")) {
      setCurrentSrc(fallbackSrc);
      setHasError(false);
      setIsLoading(true);
    }
  };

  // Generate blur placeholder
  const generateBlurDataURL = () => {
    if (blurDataURL) return blurDataURL;

    // Simple SVG blur placeholder
    const svg = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#e0f2fe;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#a7f3d0;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grad)" />
      </svg>
    `;

    return `data:image/svg+xml;base64,${btoa(svg)}`;
  };

  if (hasError && currentSrc === fallbackSrc) {
    return (
      <div
        ref={imgRef}
        className={`bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center ${className}`}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          aspectRatio: `${width}/${height}`,
        }}
        role="img"
        aria-label={alt || "Image not available"}
      >
        <div className="text-center text-gray-500">
          <div className="text-2xl mb-2">📷</div>
          <div className="text-sm">Image not available</div>
        </div>
      </div>
    );
  }

  return (
    <div ref={imgRef} className={`relative overflow-hidden ${className}`}>
      {/* Loading placeholder with blur effect */}
      {isLoading && placeholder === "blur" && (
        <div
          className="absolute inset-0 bg-cover bg-center filter blur-sm"
          style={{
            backgroundImage: `url(${generateBlurDataURL()})`,
          }}
        />
      )}

      {/* Spinner for loading */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100/50">
          <div className="w-8 h-8 border-2 border-teal-300 border-t-teal-500 rounded-full animate-spin"></div>
        </div>
      )}

      {/* Modern picture element with WebP support */}
      {currentSrc && (
        <picture>
          <source srcSet={srcSet} sizes={sizes} type="image/webp" />
          <source
            srcSet={createSrcSet(fallbackSrc)}
            sizes={sizes}
            type="image/jpeg"
          />
          <img
            src={currentSrc}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            onLoad={handleLoad}
            onError={handleError}
            className={`transition-opacity duration-500 ${
              isLoading ? "opacity-0" : "opacity-100"
            } w-full h-full object-cover`}
            style={{
              aspectRatio: `${width}/${height}`,
              maxWidth: "100%",
              height: "auto",
            }}
          />
        </picture>
      )}
    </div>
  );
}
