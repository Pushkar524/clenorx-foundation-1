"use client";

import { motion } from "motion/react";

type BlurredStaggerProps = {
  text?: string;
  className?: string;
};

export const BlurredStagger = ({
  text = "we love hextaui.com ❤️",
  className = "",
}: BlurredStaggerProps) => {
  const headingText = text;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const letterAnimation = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
    },
  };

  const words = headingText.split(" ");
  let charIndex = 0;

  return (
    <div className="overflow-visible">
      <motion.h1
        variants={container}
        initial="hidden"
        animate="show"
        className={className}
      >
        {words.map((word, wordIdx) => (
          <span key={wordIdx} style={{ whiteSpace: "nowrap" }}>
            {word.split("").map((char) => {
              const idx = charIndex++;
              return (
                <motion.span
                  key={idx}
                  variants={letterAnimation}
                  transition={{ duration: 0.55 }}
                >
                  {char}
                </motion.span>
              );
            })}
            {wordIdx < words.length - 1 && (() => { charIndex++; return " "; })()}
          </span>
        ))}
      </motion.h1>
    </div>
  );
};