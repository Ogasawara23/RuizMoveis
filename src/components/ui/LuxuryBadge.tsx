"use client";

import React from "react";
import { motion } from "framer-motion";

interface LuxuryBadgeProps {
  text: string;
  className?: string;
}

export default function LuxuryBadge({ text, className = "" }: LuxuryBadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`inline-flex items-center rounded-none border border-brand-gold/25 bg-brand-gold/5 px-3.5 py-1.5 text-[8px] font-bold tracking-[0.2em] text-brand-gold uppercase backdrop-blur-md ${className}`}
    >
      {text}
    </motion.span>
  );
}
