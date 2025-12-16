import React, { useMemo } from 'react';
import { FireworkId } from '../types';
import { Sparkles } from 'lucide-react';

interface FireworkPreviewProps {
  selectedId: FireworkId | null;
  colorClass: string; // e.g., "text-pink-500"
}

interface Particle {
  x: number;
  y: number;
  scale: number;
  colorVariance: string; // To add slight color depth
}

// Convert Tailwind text color to background/shadow color
const getColorStyles = (twClass: string) => {
  const colorMap: Record<string, string> = {
    'text-pink-500': '#ec4899',
    'text-yellow-400': '#facc15',
    'text-blue-400': '#60a5fa',
    'text-orange-400': '#fb923c',
    'text-purple-400': '#c084fc',
    'text-red-400': '#f87171',
  };
  return colorMap[twClass] || '#ffffff';
};

const FireworkPreview: React.FC<FireworkPreviewProps> = ({ selectedId, colorClass }) => {
  const hexColor = getColorStyles(colorClass);

  // Generate particles based on the shape ID
  const particles: Particle[] = useMemo(() => {
    if (!selectedId) return [];

    const count = 60; // Increased particle count for better effect
    const pts: Particle[] = [];

    for (let i = 0; i < count; i++) {
      let x = 0;
      let y = 0;
      
      const angle = (i / count) * Math.PI * 2;
      const t = angle; 

      switch (selectedId) {
        case FireworkId.HEART:
          // Heart curve equation
          x = 16 * Math.pow(Math.sin(t), 3);
          y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          x *= 3.5;
          y *= 3.5;
          break;

        case FireworkId.STAR:
          // Star shape (5 points)
          const starAngle = (i / count) * Math.PI * 2 * 2; 
          const rStar = (i % 2 === 0) ? 70 : 30;
          x = rStar * Math.cos(starAngle - Math.PI / 2);
          y = rStar * Math.sin(starAngle - Math.PI / 2);
          break;

        case FireworkId.RING:
          // Perfect circle
          const rRing = 65; 
          x = rRing * Math.cos(angle);
          y = rRing * Math.sin(angle);
          break;

        case FireworkId.CLASSIC:
          // Starburst Explosion
          const rClassic = Math.pow(Math.random(), 0.6) * 80; 
          const scatterAngle = Math.random() * Math.PI * 2;
          x = rClassic * Math.cos(scatterAngle);
          y = rClassic * Math.sin(scatterAngle);
          break;

        case FireworkId.METEOR:
          // Meteor Shower style - adapted for radial explosion preview
          // We make them shoot diagonally downwards
          const spread = (i - count/2) * 4;
          x = spread * 1.5;
          y = Math.abs(spread) * 0.5 + Math.random() * 40 - 20;
          break;

        case FireworkId.FLOWER:
          // Flower petals
          const rFlower = 55 + 25 * Math.sin(6 * t);
          x = rFlower * Math.cos(t);
          y = rFlower * Math.sin(t);
          break;
          
        default:
            x = 0; y = 0;
      }

      pts.push({
        x,
        y,
        scale: Math.random() * 0.5 + 0.5,
        colorVariance: Math.random() > 0.7 ? '#ffffff' : hexColor
      });
    }
    return pts;
  }, [selectedId, hexColor]);

  // If no selection, show placeholder
  if (!selectedId) {
    return (
      <div className="w-full h-48 mb-6 rounded-3xl bg-slate-900/30 backdrop-blur-xl border border-white/10 flex flex-col items-center justify-center text-slate-500 shadow-inner relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent opacity-50 pointer-events-none"></div>
         <Sparkles className="w-10 h-10 mb-2 opacity-50 animate-pulse text-gold-500" />
         <p className="text-sm font-light tracking-widest uppercase text-slate-400">请选择样式预览</p>
      </div>
    );
  }

  return (
    <div 
      className="w-full h-48 mb-6 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-red-500/20 flex items-center justify-center relative overflow-hidden shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]"
    >
      <style>{`
        /* 1. Launch Phase: Shell moves up rapidly */
        @keyframes launch-up {
          0% { transform: translateY(160px) scale(0.4); opacity: 0; }
          10% { opacity: 1; }
          35% { transform: translateY(0) scale(1); opacity: 1; }
          38% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 0; transform: translateY(-10px); }
        }

        /* 2. Flash Phase: Center burst */
        @keyframes flash-burst {
          0%, 35% { opacity: 0; transform: scale(0); }
          37% { opacity: 1; transform: scale(2.5); }
          45% { opacity: 0; transform: scale(0.5); }
          100% { opacity: 0; }
        }

        /* 3. Explode Phase: "Explode - Drift/Split - Dissipate" */
        @keyframes particle-explode {
          0%, 36% { 
            transform: translate3d(0, 0, 0) scale(0); 
            opacity: 0; 
          }
          /* Step A: EXPLODE (Fast expansion) */
          45% { 
            transform: translate3d(var(--tx), var(--ty), 0) scale(1.2); 
            opacity: 1; 
            animation-timing-function: cubic-bezier(0.1, 0.9, 0.2, 1);
          }
          /* Step B: DRIFT/SPLIT (Slight continued expansion + Hang time) */
          70% { 
            transform: translate3d(calc(var(--tx) * 1.1), calc(var(--ty) * 1.1), 0) scale(0.8); 
            opacity: 0.5; /* Reduced opacity to make fade out more pronounced */
          }
          /* Step C: DISSIPATE (Fade out with slight gravity, no heavy drop) */
          100% { 
            transform: translate3d(calc(var(--tx) * 1.15), calc(var(--ty) + 35px), 0) scale(0); 
            opacity: 0; 
          }
        }
      `}</style>

      {/* 
        Container with key={selectedId} forces a full re-render 
        and animation restart when selection changes.
      */}
      <div key={selectedId} className="relative w-full h-full flex items-center justify-center">
        
        {/* Background Radial Glow - Warmer for New Year */}
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none transition-colors duration-500"
          style={{ background: `radial-gradient(circle at center, ${hexColor}, transparent 60%)` }}
        ></div>

        {/* Phase 1: Rising Shell */}
        <div 
          className="absolute w-1 h-4 rounded-full blur-[1px] opacity-0"
          style={{ 
            backgroundColor: hexColor,
            boxShadow: `0 0 10px ${hexColor}`,
            animation: 'launch-up 4s ease-out infinite' 
          }}
        ></div>

        {/* Phase 2: Central Flash */}
        <div 
          className="absolute w-4 h-4 rounded-full bg-white z-20 opacity-0"
          style={{ 
            boxShadow: `0 0 30px 10px ${hexColor}`,
            animation: 'flash-burst 4s ease-out infinite' 
          }}
        ></div>

        {/* Phase 3: Particles */}
        {particles.map((p, idx) => (
          <div
            key={idx}
            className="absolute rounded-full opacity-0"
            style={{
              '--tx': `${p.x}px`,
              '--ty': `${p.y}px`,
              width: '3px',
              height: '3px',
              backgroundColor: p.colorVariance,
              boxShadow: `0 0 4px ${p.colorVariance}`,
              animation: `particle-explode 4s linear infinite`,
              // Random micro-delays to make the explosion feel organic, not robotic
              animationDelay: `${Math.random() * 0.05}s` 
            } as React.CSSProperties}
          />
        ))}

      </div>
    </div>
  );
};

export default FireworkPreview;