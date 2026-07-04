// Performance optimization utilities

/**
 * Preload critical images for better user experience
 */
export const preloadImage = (src, priority = false) => {
  if (typeof window === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = priority ? 'preload' : 'prefetch';
  link.as = 'image';
  link.href = src;
  link.crossOrigin = 'anonymous';
  
  // Add to head if not already present
  if (!document.querySelector(`link[href="${src}"]`)) {
    document.head.appendChild(link);
  }
};

/**
 * Preload critical resources
 */
export const preloadResource = (href, type = 'script', crossOrigin = null) => {
  if (typeof window === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = type;
  link.href = href;
  
  if (crossOrigin) {
    link.crossOrigin = crossOrigin;
  }
  
  if (!document.querySelector(`link[href="${href}"]`)) {
    document.head.appendChild(link);
  }
};

/**
 * Add DNS prefetch for external domains
 */
export const addDnsPrefetch = (domain) => {
  if (typeof window === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = 'dns-prefetch';
  link.href = domain;
  
  if (!document.querySelector(`link[href="${domain}"]`)) {
    document.head.appendChild(link);
  }
};

/**
 * Add preconnect for critical external domains
 */
export const addPreconnect = (domain, crossOrigin = false) => {
  if (typeof window === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = domain;
  
  if (crossOrigin) {
    link.crossOrigin = 'anonymous';
  }
  
  if (!document.querySelector(`link[href="${domain}"]`)) {
    document.head.appendChild(link);
  }
};

/**
 * Optimize images with WebP support and lazy loading
 */
export const getOptimizedImageUrl = (src, options = {}) => {
  const {
    width = 800,
    height = 600,
    quality = 85,
    format = 'webp'
  } = options;
  
  if (src.includes('ucarecdn.com')) {
    const baseUrl = src.split('/-/')[0];
    return `${baseUrl}/-/format/${format}/-/quality/${quality}/-/resize/${width}x${height}/-/smart/-/progressive/yes/`;
  }
  
  if (src.includes('createusercontent.com')) {
    return `${src}?format=${format}&quality=${quality}&width=${width}&height=${height}`;
  }
  
  return src;
};

/**
 * Debounce function for performance
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function for performance
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Get optimal image sizes for responsive design
 */
export const getResponsiveImageSizes = (breakpoints = {}) => {
  const defaultBreakpoints = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    ...breakpoints
  };
  
  return Object.entries(defaultBreakpoints)
    .map(([key, value]) => `(max-width: ${value}px) ${Math.round(value * 0.9)}px`)
    .join(', ') + ', 100vw';
};

/**
 * Initialize performance optimizations
 */
export const initPerformanceOptimizations = () => {
  if (typeof window === 'undefined') return;
  
  // Preconnect to critical domains
  addPreconnect('https://fonts.googleapis.com');
  addPreconnect('https://fonts.gstatic.com', true);
  addPreconnect('https://ucarecdn.com');
  
  // DNS prefetch for analytics
  addDnsPrefetch('//www.googletagmanager.com');
  addDnsPrefetch('//www.google-analytics.com');
  
  // Preload critical fonts
  preloadResource(
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap',
    'style'
  );
};

/**
 * Lazy load component with intersection observer
 */
export const createLazyLoader = (callback, options = {}) => {
  const defaultOptions = {
    rootMargin: '50px',
    threshold: 0.1,
    ...options
  };
  
  return new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
      }
    });
  }, defaultOptions);
};

/**
 * Web Vitals reporting (for monitoring)
 */
export const reportWebVitals = (metric) => {
  if (typeof window === 'undefined') return;
  
  // Send to analytics (Google Analytics example)
  if (window.gtag) {
    window.gtag('event', metric.name, {
      event_category: 'Web Vitals',
      event_label: metric.id,
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      non_interaction: true,
    });
  }
  
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log('Web Vital:', metric);
  }
};