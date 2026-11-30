"use client";

import React, { useEffect, useRef } from "react";

interface VibrationWaveProps {
  className?: string;
  height?: number;
  interactive?: boolean;
}

export default function VibrationWave({
  className = "",
  height = 160,
  interactive = false,
}: VibrationWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = height;
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const render = () => {
      phase += 0.04;
      const width = canvas.width;
      const h = canvas.height;
      const midY = h / 2;

      ctx.clearRect(0, 0, width, h);

      // Draw subtle horizontal center reference line
      ctx.beginPath();
      ctx.strokeStyle = "rgba(185, 197, 197, 0.1)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // 1. Raw Machine Vibration (High amplitude, chaotic frequencies decaying towards the center)
      ctx.beginPath();
      ctx.strokeStyle = "rgba(165, 232, 213, 0.25)";
      ctx.lineWidth = 1.5;

      for (let x = 0; x < width; x += 3) {
        // Damping envelope from left to right: starts high, decays to stabilized
        const factor = Math.max(0.12, 1 - (x / width) * 0.85);
        const y1 = Math.sin(x * 0.04 + phase * 1.8) * 28 * factor;
        const y2 = Math.cos(x * 0.08 - phase * 1.2) * 14 * factor;
        const y = midY + y1 + y2;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 2. V Tech Isolated Stabilized Harmonic Line (Clean, controlled, attenuated Cyan line)
      ctx.beginPath();
      ctx.strokeStyle = "#36D5D0";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#36D5D0";
      ctx.shadowBlur = 12;

      for (let x = 0; x < width; x += 3) {
        // Controlled, low-amplitude gentle harmonic
        const progress = x / width;
        const dampingEnvelope = Math.exp(-progress * 2.2);
        const amplitude = 6 + dampingEnvelope * 18;
        const y = midY + Math.sin(x * 0.02 + phase) * amplitude;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Reset shadow for next frame
      ctx.shadowBlur = 0;

      // Draw active damping nodes along the stabilized wave
      const nodeX = (width * 0.65 + Math.sin(phase) * 40);
      const nodeY = midY + Math.sin(nodeX * 0.02 + phase) * 8;

      ctx.beginPath();
      ctx.fillStyle = "#36D5D0";
      ctx.arc(nodeX, nodeY, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.strokeStyle = "rgba(54, 213, 208, 0.4)";
      ctx.lineWidth = 2;
      ctx.arc(nodeX, nodeY, 8 + (Math.sin(phase * 3) + 1) * 3, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [height]);

  return (
    <div className={`relative overflow-hidden w-full ${className}`}>
      <canvas ref={canvasRef} className="w-full block" />
    </div>
  );
}
