"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";

export default function Countdown({
  value,
  className,
  style,
}: {
  value: number;
  className: string;
  style: React.CSSProperties;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(() => count.get().toFixed(1));

  useEffect(() => {
    const controls = animate(count, value, { duration: 3 });
    return () => controls.stop();
  }, []);

  return (
    <motion.pre style={style} className={className}>
      {rounded}
    </motion.pre>
  );
}

/**
 * ==============   Styles   ================
 */

const text = {
  //   fontSize: 64,
  //   color: "#8df0cc",
};
