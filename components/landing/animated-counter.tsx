"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

export function AnimatedCounter({ value, delay = 0 }: { value: number; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false);
  
  const spring = useSpring(0, { 
    damping: 30, 
    stiffness: 100,
    duration: 2000
  });
  
  const display = useTransform(spring, (current) => Math.round(current));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      spring.set(value);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [spring, value, delay]);

  useEffect(() => {
    const unsubscribe = display.on("change", (latest) => {
      setDisplayValue(latest);
    });
    return () => unsubscribe();
  }, [display]);

  if (!isVisible) return <span>0</span>;

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {displayValue.toLocaleString()}
    </motion.span>
  );
}
