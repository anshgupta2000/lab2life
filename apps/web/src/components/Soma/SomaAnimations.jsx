export default function SomaAnimations() {
  return (
    <style jsx global>{`
      @keyframes flutter {
        0%,
        100% {
          transform: translateY(0px) rotateZ(-15deg);
        }
        25% {
          transform: translateY(-8px) rotateZ(-18deg);
        }
        50% {
          transform: translateY(-4px) rotateZ(-12deg);
        }
        75% {
          transform: translateY(-10px) rotateZ(-16deg);
        }
      }

      @keyframes wing-left {
        0%,
        100% {
          transform: rotateY(0deg) rotateX(0deg) rotateZ(0deg);
        }
        25% {
          transform: rotateY(-35deg) rotateX(-12deg) rotateZ(-8deg);
        }
        50% {
          transform: rotateY(-45deg) rotateX(-15deg) rotateZ(-5deg);
        }
        75% {
          transform: rotateY(-25deg) rotateX(-10deg) rotateZ(-3deg);
        }
      }

      @keyframes wing-right {
        0%,
        100% {
          transform: rotateY(0deg) rotateX(0deg) rotateZ(0deg);
        }
        25% {
          transform: rotateY(35deg) rotateX(-12deg) rotateZ(8deg);
        }
        50% {
          transform: rotateY(45deg) rotateX(-15deg) rotateZ(5deg);
        }
        75% {
          transform: rotateY(25deg) rotateX(-10deg) rotateZ(3deg);
        }
      }

      @keyframes wing-left-lower {
        0%,
        100% {
          transform: rotateY(0deg) rotateX(0deg) rotateZ(0deg);
        }
        25% {
          transform: rotateY(-30deg) rotateX(-10deg) rotateZ(-6deg);
        }
        50% {
          transform: rotateY(-40deg) rotateX(-12deg) rotateZ(-4deg);
        }
        75% {
          transform: rotateY(-20deg) rotateX(-8deg) rotateZ(-2deg);
        }
      }

      @keyframes wing-right-lower {
        0%,
        100% {
          transform: rotateY(0deg) rotateX(0deg) rotateZ(0deg);
        }
        25% {
          transform: rotateY(30deg) rotateX(-10deg) rotateZ(6deg);
        }
        50% {
          transform: rotateY(40deg) rotateX(-12deg) rotateZ(4deg);
        }
        75% {
          transform: rotateY(20deg) rotateX(-8deg) rotateZ(2deg);
        }
      }

      /* Enhanced interactive wing states */
      @keyframes wings-excited {
        0%, 100% { 
          transform: rotateY(0deg) rotateX(0deg) rotateZ(0deg); 
        }
        25% { 
          transform: rotateY(-60deg) rotateX(-20deg) rotateZ(-15deg); 
        }
        50% { 
          transform: rotateY(-80deg) rotateX(-25deg) rotateZ(-10deg); 
        }
        75% { 
          transform: rotateY(-40deg) rotateX(-15deg) rotateZ(-5deg); 
        }
      }
      
      @keyframes wings-caring {
        0%, 100% { 
          transform: rotateY(0deg) rotateX(0deg) rotateZ(0deg); 
        }
        50% { 
          transform: rotateY(-20deg) rotateX(-8deg) rotateZ(-3deg); 
        }
      }
      
      @keyframes wings-celebrating {
        0%, 100% { 
          transform: rotateY(0deg) rotateX(0deg) rotateZ(0deg); 
        }
        16% { 
          transform: rotateY(-45deg) rotateX(-15deg) rotateZ(-8deg); 
        }
        33% { 
          transform: rotateY(45deg) rotateX(-15deg) rotateZ(8deg); 
        }
        50% { 
          transform: rotateY(-45deg) rotateX(-15deg) rotateZ(-8deg); 
        }
        66% { 
          transform: rotateY(45deg) rotateX(-15deg) rotateZ(8deg); 
        }
        83% { 
          transform: rotateY(-45deg) rotateX(-15deg) rotateZ(-8deg); 
        }
      }

      /* Enhanced state animations */
      @keyframes excited-flutter {
        0%, 100% { 
          transform: translateY(0px) rotateZ(-12deg) scale(1); 
        }
        25% { 
          transform: translateY(-15px) rotateZ(-20deg) scale(1.15); 
        }
        50% { 
          transform: translateY(-25px) rotateZ(-8deg) scale(1.1); 
        }
        75% { 
          transform: translateY(-18px) rotateZ(-16deg) scale(1.12); 
        }
      }

      @keyframes caring-sway {
        0%, 100% { 
          transform: translateY(0px) rotateZ(-12deg) scale(1); 
        }
        50% { 
          transform: translateY(-5px) rotateZ(-15deg) scale(1.02); 
        }
      }

      @keyframes celebration-dance {
        0%, 100% { 
          transform: translateY(0px) rotateZ(-12deg) scale(1); 
        }
        16% { 
          transform: translateY(-10px) rotateZ(-18deg) scale(1.08); 
        }
        33% { 
          transform: translateY(-15px) rotateZ(-6deg) scale(1.12); 
        }
        50% { 
          transform: translateY(-12px) rotateZ(-20deg) scale(1.05); 
        }
        66% { 
          transform: translateY(-18px) rotateZ(-4deg) scale(1.1); 
        }
        83% { 
          transform: translateY(-8px) rotateZ(-16deg) scale(1.06); 
        }
      }

      @keyframes achievement-pulse {
        0%, 100% { 
          opacity: 0.9; 
          transform: scale(1); 
          box-shadow: 0 0 10px rgba(251, 191, 36, 0.5);
        }
        50% { 
          opacity: 1; 
          transform: scale(1.2); 
          box-shadow: 0 0 20px rgba(251, 191, 36, 0.8);
        }
      }

      @keyframes gentle-appear {
        0% {
          opacity: 0;
          transform: translateY(15px) scale(0.9);
        }
        100% {
          opacity: 1;
          transform: translateY(0px) scale(1);
        }
      }

      @keyframes gentle-glow {
        0%,
        100% {
          filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15));
        }
        50% {
          filter: drop-shadow(0 0 25px rgba(139, 92, 246, 0.8));
        }
      }

      @keyframes twinkle {
        0%,
        100% {
          opacity: 0.3;
          transform: scale(1);
        }
        50% {
          opacity: 1;
          transform: scale(1.5);
        }
      }

      @keyframes fade-in {
        0% {
          opacity: 0;
          transform: translateY(5px) scale(0.9);
        }
        100% {
          opacity: 1;
          transform: translateY(0px) scale(1);
        }
      }

      @keyframes welcome-bounce {
        0%,
        100% {
          transform: translateY(0px) rotateZ(-12deg) scale(1);
        }
        25% {
          transform: translateY(-15px) rotateZ(-15deg) scale(1.1);
        }
        50% {
          transform: translateY(-8px) rotateZ(-9deg) scale(1.05);
        }
        75% {
          transform: translateY(-12px) rotateZ(-14deg) scale(1.08);
        }
      }

      @keyframes welcome-flutter {
        0%,
        100% {
          transform: rotateZ(-12deg) scale(1);
        }
        25% {
          transform: rotateZ(-15deg) scale(1.15);
        }
        50% {
          transform: rotateZ(-9deg) scale(1.1);
        }
        75% {
          transform: rotateZ(-14deg) scale(1.12);
        }
      }

      @keyframes antenna-left {
        0%,
        100% {
          transform: rotate(0deg);
        }
        50% {
          transform: rotate(-8deg);
        }
      }

      @keyframes antenna-right {
        0%,
        100% {
          transform: rotate(0deg);
        }
        50% {
          transform: rotate(8deg);
        }
      }

      /* Animation classes */
      .animate-flutter {
        animation: flutter 2.5s ease-in-out infinite;
      }

      .animate-wing-left {
        animation: wing-left 1.2s ease-in-out infinite;
        animation-delay: 0s;
      }

      .animate-wing-right {
        animation: wing-right 1.2s ease-in-out infinite;
        animation-delay: 0.1s;
      }

      .animate-wing-left-lower {
        animation: wing-left-lower 1.2s ease-in-out infinite;
        animation-delay: 0.05s;
      }

      .animate-wing-right-lower {
        animation: wing-right-lower 1.2s ease-in-out infinite;
        animation-delay: 0.15s;
      }

      /* Enhanced interactive wing states */
      .animate-wings-excited .animate-wing-left,
      .animate-wings-excited .animate-wing-right,
      .animate-wings-excited .animate-wing-left-lower,
      .animate-wings-excited .animate-wing-right-lower {
        animation: wings-excited 0.8s ease-in-out infinite;
      }
      
      .animate-wings-caring .animate-wing-left,
      .animate-wings-caring .animate-wing-right,
      .animate-wings-caring .animate-wing-left-lower,
      .animate-wings-caring .animate-wing-right-lower {
        animation: wings-caring 2s ease-in-out infinite;
      }
      
      .animate-wings-celebrating .animate-wing-left,
      .animate-wings-celebrating .animate-wing-right,
      .animate-wings-celebrating .animate-wing-left-lower,
      .animate-wings-celebrating .animate-wing-right-lower {
        animation: wings-celebrating 1.5s ease-in-out infinite;
      }

      /* Enhanced state animations */
      .animate-excited-flutter {
        animation: excited-flutter 1.5s ease-in-out infinite;
      }

      .animate-caring-sway {
        animation: caring-sway 3s ease-in-out infinite;
      }

      .animate-celebration-dance {
        animation: celebration-dance 2s ease-in-out infinite;
      }

      .animate-achievement-pulse {
        animation: achievement-pulse 2s ease-in-out infinite;
      }

      .animate-gentle-appear {
        animation: gentle-appear 0.6s ease-out forwards;
      }

      .animate-gentle-glow {
        animation: gentle-glow 2s ease-in-out;
      }

      .animate-twinkle {
        animation: twinkle 3s ease-in-out infinite;
      }

      .animate-fade-in {
        animation: fade-in 0.4s ease-out forwards;
      }

      .animate-welcome-bounce {
        animation: welcome-bounce 2s ease-in-out infinite;
      }

      .animate-welcome-flutter {
        animation: welcome-flutter 1.5s ease-in-out infinite;
      }

      .animate-antenna-left {
        animation: antenna-left 3s ease-in-out infinite;
        transform-origin: 47px 30px;
      }

      .animate-antenna-right {
        animation: antenna-right 3s ease-in-out infinite;
        animation-delay: 0.5s;
        transform-origin: 53px 30px;
      }
    `}</style>
  );
}
