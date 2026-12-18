"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";

type SectionHeadingProps = {
  children: ReactNode;
  id?: string;
};

export default function SectionHeading({
  children,
  id,
}: SectionHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  const visible = useInView(ref, {
    once: true,
    margin: "-64px 0px -64px 0px",
  });

  return (
    <h2
      ref={ref}
      id={id}
      data-reveal-skip
      className="section-heading font-display text-base font-normal text-muted-foreground"
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="section-heading-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: visible ? 1 : 0 }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
    </h2>
  );
}