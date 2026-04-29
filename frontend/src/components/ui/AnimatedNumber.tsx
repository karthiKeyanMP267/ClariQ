"use client";

import { useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function AnimatedNumber({
  value,
  decimals = 1,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 90, damping: 22, mass: 0.7 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    return spring.on("change", (latest) => {
      setDisplay(latest.toFixed(decimals));
    });
  }, [decimals, spring]);

  useEffect(() => {
    motionValue.set(value);
  }, [motionValue, value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}
