export default function GlobalStyles() {
  return (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
      
      body {
        font-family: 'Inter', sans-serif;
      }

      /* Optimize scrolling performance for parallax */
      html {
        scroll-behavior: smooth;
      }
      
      * {
        will-change: auto;
      }

      /* Optimize elements that will have parallax transformations */
      [style*="transform"]:not(.no-parallax) {
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000px;
      }

      @media (prefers-reduced-motion: reduce) {
        .hover\\:scale-105,
        .hover\\:scale-\\[1\\.02\\],
        .group-hover\\:translate-x-1,
        .hover\\:scale-110,
        .hover\\:translate-x-1,
        [style*="transform"] {
          transform: none !important;
        }
        
        /* Disable parallax for users who prefer reduced motion */
        .parallax-element {
          transform: none !important;
        }
        
        html {
          scroll-behavior: auto;
        }
      }
      
      /* Custom animations for enhanced user experience */
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes parallaxFloat {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        33% { transform: translateY(-5px) rotate(1deg); }
        66% { transform: translateY(5px) rotate(-1deg); }
      }
      
      .animate-float {
        animation: float 6s ease-in-out infinite;
      }
      
      .animate-fadeInUp {
        animation: fadeInUp 0.6s ease-out forwards;
      }
      
      .animate-parallax-float {
        animation: parallaxFloat 8s ease-in-out infinite;
      }
      
      /* Smooth parallax transitions */
      .parallax-smooth {
        transition: transform 0.1s cubic-bezier(0.33, 1, 0.68, 1);
      }
      
      /* Enhanced hover effects for parallax elements */
      .parallax-hover:hover {
        transform: translateY(-5px) !important;
        transition: transform 0.3s ease-out;
      }
      
      /* Optimize GPU acceleration for better performance */
      .gpu-accelerated {
        transform: translate3d(0, 0, 0);
        will-change: transform;
      }
      
      /* Backdrop blur optimization */
      .backdrop-blur-optimized {
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
      }
      
      /* Gradient text optimization */
      .gradient-text-optimized {
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-attachment: fixed;
      }
    `}</style>
  );
}
