"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  children: string;
  className?: string;
  delay?: number;
  tag?: "h1" | "h2" | "h3" | "p" | "span";
}

export function RevealText({ children, className = "", delay = 0, tag = "h2" }: Props) {
  const words = children.split(" ");
  const Tag = tag;

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: delay } },
  };

  const word = {
    hidden: { opacity: 0, y: 32, skewY: 3 },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <Tag className={className}>
      <motion.span
        className="inline"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {words.map((w, i) => (
          <motion.span key={i} variants={word} className="inline-block mr-[0.25em]">
            {w}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
