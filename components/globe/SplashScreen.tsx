"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const increment = (100 - prev) * 0.08;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 3200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden">
      {/* glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(110,231,192,0.14),transparent_55%)]" />

      {/* vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black" />

      {/* content */}
      <div className="relative text-center w-full px-8 max-w-xl">

        {/* small label */}
        <p className="text-white/40 text-[11px] tracking-[0.4em] uppercase">
          Loading Experience
        </p>

        {/* main title */}
        <h1 className="mt-6 text-white text-4xl md:text-5xl font-light tracking-wide">
          Travels by
        </h1>

        {/* BIG NAME */}
        <h2 className="mt-3 text-[#6ee7c0] text-5xl md:text-6xl font-semibold tracking-tight leading-none">
          Shayyanne Marasigan
        </h2>

        {/* subtitle */}
        <p className="text-white/30 text-sm mt-5">
          Initializing 3D globe system
        </p>

        {/* progress */}
        <div className="mt-10 max-w-md mx-auto">
          <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#6ee7c0] transition-all duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between mt-3 text-[11px] text-white/30">
            <span>LOADING</span>
            <span>{Math.floor(progress)}%</span>
          </div>
        </div>
      </div>

      {/* fade out */}
      <style jsx>{`
        div {
          animation: fadeOut 0.6s ease forwards;
          animation-delay: 2.8s;
        }

        @keyframes fadeOut {
          to {
            opacity: 0;
            transform: scale(1.02);
            filter: blur(2px);
          }
        }
      `}</style>
    </div>
  );
}