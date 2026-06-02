"use client";

import { motion } from "framer-motion";

const threatLocations = [
  { x: 25, y: 35, intensity: "high" },
  { x: 48, y: 28, intensity: "critical" },
  { x: 75, y: 45, intensity: "medium" },
  { x: 82, y: 35, intensity: "high" },
  { x: 55, y: 55, intensity: "low" },
  { x: 30, y: 60, intensity: "medium" },
  { x: 65, y: 25, intensity: "critical" },
  { x: 20, y: 45, intensity: "high" },
];

export function WorldMap() {
  return (
    <div className="relative h-[80px] w-full overflow-hidden rounded-lg">
      {/* Simplified world map background */}
      <svg viewBox="0 0 100 50" className="w-full h-full opacity-20">
        {/* Simplified continent shapes */}
        <path
          d="M15 15 Q20 10 30 12 L35 18 Q32 22 28 20 L20 22 Q15 20 15 15"
          fill="#7748ff"
          opacity="0.5"
        />
        <path
          d="M20 25 Q25 22 30 28 L28 38 Q22 42 18 35 L20 25"
          fill="#7748ff"
          opacity="0.5"
        />
        <path
          d="M40 10 Q55 8 65 15 L70 25 Q65 30 55 28 L45 20 Q40 15 40 10"
          fill="#7748ff"
          opacity="0.5"
        />
        <path
          d="M42 22 Q48 18 55 22 L52 35 Q45 40 42 32 L42 22"
          fill="#7748ff"
          opacity="0.5"
        />
        <path
          d="M70 15 Q80 12 88 18 L90 30 Q85 38 78 35 L72 25 Q70 20 70 15"
          fill="#7748ff"
          opacity="0.5"
        />
        <path
          d="M75 35 Q82 32 88 38 L85 45 Q78 48 75 42 L75 35"
          fill="#7748ff"
          opacity="0.5"
        />
      </svg>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(#7748ff 1px, transparent 1px), linear-gradient(90deg, #7748ff 1px, transparent 1px)`,
          backgroundSize: "10% 20%",
        }}
      />

      {/* Threat dots */}
      {threatLocations.map((loc, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8 + i * 0.15 }}
        >
          {/* Pulse ring */}
          <motion.div
            className={`absolute -inset-2 rounded-full ${
              loc.intensity === "critical"
                ? "bg-[#e70000]"
                : loc.intensity === "high"
                ? "bg-[#e78300]"
                : loc.intensity === "medium"
                ? "bg-[#e6d96b]"
                : "bg-[#4aaf56]"
            }`}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
          {/* Dot */}
          <div
            className={`w-2 h-2 rounded-full ${
              loc.intensity === "critical"
                ? "bg-[#e70000]"
                : loc.intensity === "high"
                ? "bg-[#e78300]"
                : loc.intensity === "medium"
                ? "bg-[#e6d96b]"
                : "bg-[#4aaf56]"
            }`}
            style={{
              boxShadow: `0 0 8px ${
                loc.intensity === "critical"
                  ? "#e70000"
                  : loc.intensity === "high"
                  ? "#e78300"
                  : loc.intensity === "medium"
                  ? "#e6d96b"
                  : "#4aaf56"
              }`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
