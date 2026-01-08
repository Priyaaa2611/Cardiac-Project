
import React from 'react';

interface Heart3DProps {
  intensity?: 'low' | 'medium' | 'high';
  color?: string;
}

const Heart3D: React.FC<Heart3DProps> = ({ intensity = 'medium', color = '#10b981' }) => {
  const getPulseSpeed = () => {
    switch(intensity) {
      case 'high': return '0.8s';
      case 'medium': return '1.2s';
      default: return '2s';
    }
  };

  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Outer Orbiting Rings */}
      <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
      <div className="absolute inset-4 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
      
      {/* Glowing Rings */}
      <div className="absolute w-48 h-48 rounded-full opacity-20 blur-xl" style={{ backgroundColor: color, animation: `pulse ${getPulseSpeed()} infinite ease-in-out` }} />
      <div className="absolute w-32 h-32 rounded-full opacity-40 blur-lg" style={{ backgroundColor: color, animation: `pulse ${getPulseSpeed()} infinite ease-in-out 0.2s` }} />

      {/* Main Heart Container */}
      <div className="relative z-10 w-40 h-40 filter drop-shadow-[0_0_20px_rgba(16,185,129,0.4)]">
        <svg viewBox="0 0 100 100" className="w-full h-full" style={{ animation: `heartbeat ${getPulseSpeed()} infinite` }}>
          <path
            fill={color}
            d="M50 88.9L14.4 53.4C4.1 43.1 4.1 26.3 14.4 16c10.3-10.3 26.8-10.3 37.1 0L50 17.5l-1.5-1.5C58.8 5.7 75.3 5.7 85.6 16c10.3 10.3 10.3 27.1 0 37.4L50 88.9z"
          />
          {/* Internal Pulse Line */}
          <path
            d="M30 50 L45 50 L50 35 L55 65 L60 50 L75 50"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-90"
          />
          <circle cx="50" cy="45" r="5" fill="white" className="opacity-40" />
        </svg>
      </div>

      {/* Status Badges */}
      <div className="absolute top-0 right-0 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-lg flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Safe Zone</span>
      </div>
      
      <div className="absolute bottom-4 left-0 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-lg flex items-center gap-2">
        <div className="w-2 h-2 bg-sky-400 rotate-45" />
        <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Real-time</span>
      </div>

      <style>{`
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          15% { transform: scale(1.15); }
          30% { transform: scale(1.05); }
          45% { transform: scale(1.2); }
        }
        @keyframes pulse {
          0% { transform: scale(0.8); opacity: 0.3; }
          100% { transform: scale(1.8); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Heart3D;
