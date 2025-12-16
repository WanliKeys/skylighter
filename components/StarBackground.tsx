import React from 'react';

const StarBackground: React.FC = () => {
  // Generate static stars
  const stars = React.useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.7 + 0.3
    }));
  }, []);

  // Generate festive lanterns
  const lanterns = React.useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => ({
      id: `l-${i}`,
      left: `${10 + Math.random() * 80}%`, // Keep them somewhat centered horizontally
      scale: 0.5 + Math.random() * 0.5,
      duration: 15 + Math.random() * 10, // Slow rising
      delay: Math.random() * -20, // Start at different positions
      wobble: Math.random() * 20 - 10, // Slight horizontal drift
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Deep gradient background - slightly warmer/redder at the bottom for New Year */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-red-950/40"></div>
      
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
      
      {/* Lanterns (New Year Element) */}
      {lanterns.map((l) => (
        <div
          key={l.id}
          className="absolute bottom-0 opacity-80"
          style={{
            left: l.left,
            animation: `float-up ${l.duration}s linear infinite`,
            animationDelay: `${l.delay}s`,
            transform: `scale(${l.scale})`,
          }}
        >
          {/* Lantern Body */}
          <div className="relative w-6 h-8 bg-gradient-to-b from-orange-400 to-red-600 rounded-t-lg rounded-b-md shadow-[0_0_15px_rgba(251,146,60,0.6)]">
            {/* Inner Light */}
            <div className="absolute inset-x-1 top-2 bottom-1 bg-yellow-200/20 blur-sm rounded-full animate-pulse"></div>
          </div>
        </div>
      ))}
      
      {/* Warm Golden City Glow at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-festival-red/20 via-orange-900/10 to-transparent"></div>
    </div>
  );
};

export default StarBackground;