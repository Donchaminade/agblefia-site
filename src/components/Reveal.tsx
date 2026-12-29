import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
};

/** Apparition par défaut : opacité 0→1 et y 40→0, 0,5 s easeOut, une seule fois. */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: reduce ? 0 : delay }}
    >
      {children}
    </Tag>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export function useCardVariants(): Variants {
  const reduce = useReducedMotion();
  return {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  align = "center",
  id,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  align?: "center" | "left";
  id?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2
        id={id}
        className="mt-4 text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[40px] lg:text-[44px]"
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-brand-deep">{accent}</span>
          </>
        ) : null}
      </h2>
      {text ? <p className="mt-4 text-[17px] leading-relaxed text-body sm:text-lg">{text}</p> : null}
    </Reveal>
  );
}
