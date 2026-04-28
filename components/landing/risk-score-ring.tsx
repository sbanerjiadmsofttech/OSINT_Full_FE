"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function RiskScoreRing({ score }: { score: number }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        setAnimatedScore(current);
        if (current >= score) clearInterval(interval);
      }, 20);
      return () => clearInterval(interval);
    }, 800);
    return () => clearTimeout(timer);
  }, [score]);

  const getScoreColor = (s: number) => {
    if (s >= 80) return "#e70000";
    if (s >= 60) return "#e78300";
    if (s >= 40) return "#e6d96b";
    return "#4aaf56";
  };

  return (
    <div className="relative flex items-center justify-center">
      <svg width="100" height="100" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="#333333"
          strokeWidth="8"
        />
        {/* Animated progress circle */}
        <motion.circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke={getScoreColor(animatedScore)}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 50 50)"
          style={{
            filter: `drop-shadow(0 0 8px ${getScoreColor(animatedScore)}50)`,
          }}
        />
        {/* Glow effect */}
        <defs>
          <radialGradient id="scoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={getScoreColor(animatedScore)} stopOpacity="0.3" />
            <stop offset="100%" stopColor={getScoreColor(animatedScore)} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="35" fill="url(#scoreGlow)" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-white">{animatedScore}</span>
        <span className="text-xs text-[#ffffffb6]">/100</span>
      </div>
    </div>
  );
}
