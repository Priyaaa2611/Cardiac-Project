
import React, { useEffect, useRef } from 'react';

const ECGWave: React.FC<{ active?: boolean }> = ({ active = true }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let x = 0;
    const width = canvas.width;
    const height = canvas.height;
    const midY = height / 2;
    const points: number[] = new Array(Math.floor(width / 2)).fill(midY);

    const draw = () => {
      if (!active) return;
      
      // Background with faint grid
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, width, height);

      // Grid
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < width; i += 25) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke();
      }
      for (let i = 0; i < height; i += 25) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
      }

      // ECG Logic
      let y = midY;
      const cycle = x % 100;
      if (cycle < 8) y -= Math.sin((cycle / 8) * Math.PI) * 4; // P
      else if (cycle >= 12 && cycle < 15) y += 5; // Q
      else if (cycle >= 15 && cycle < 20) y -= 40; // R
      else if (cycle >= 20 && cycle < 25) y += 15; // S
      else if (cycle >= 40 && cycle < 65) y -= Math.sin(((cycle - 40) / 25) * Math.PI) * 10; // T

      points.push(y);
      if (points.length > width / 2) points.shift();

      // Draw Wave
      ctx.beginPath();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(239, 68, 68, 0.8)';
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      ctx.moveTo(0, points[0]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(i * 2, points[i]);
      }
      ctx.stroke();

      // Data overlay
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.5)';
      ctx.font = '10px JetBrains Mono';
      ctx.fillText('25mm/s | 10mm/mV', width - 110, height - 15);
      
      ctx.beginPath();
      ctx.fillStyle = '#ef4444';
      ctx.arc(40, 25, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('ECG LIVE', 50, 28);

      x += 1;
      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationId);
  }, [active]);

  return (
    <div className="relative w-full rounded-2xl border border-red-500/20 overflow-hidden bg-slate-950 shadow-2xl">
      <canvas 
        ref={canvasRef} 
        width={1000} 
        height={200} 
        className="w-full h-48 md:h-64 opacity-90"
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-slate-950 via-transparent to-slate-950 opacity-50" />
    </div>
  );
};

export default ECGWave;
