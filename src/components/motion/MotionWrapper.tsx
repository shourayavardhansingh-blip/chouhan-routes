"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInVariants } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface MotionWrapperProps {
  children: React.ReactNode;
  delayIndex?: number;
  className?: string;
}

export function MotionWrapper({
  children,
  delayIndex = 0,
  className,
}: MotionWrapperProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={cn("h-full", className)}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      custom={delayIndex}
      variants={fadeInVariants}
      className={cn("h-full", className)}
    >
      {children}
    </motion.div>
  );
}
