import { useEffect, useRef } from "react";
import gsap from "gsap";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Adapted from React Bits SplitText (TS-TW).
 * Runs a single entrance animation on mount and respects prefers-reduced-motion.
 */
export const SplitText = ({
  text,
  className = "",
  delay = 0.08,
  stagger = 0.055,
}: SplitTextProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const words = el.querySelectorAll<HTMLElement>("[data-split-word]");
      gsap.fromTo(
        words,
        { opacity: 0, y: 24, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          stagger,
          delay,
          ease: "power3.out",
          clearProps: "filter,transform",
        }
      );
    });

    return () => mm.revert();
  }, [text, delay, stagger]);

  const words = text.split(" ");

  return (
    <span ref={containerRef} aria-label={text} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-split-word
          aria-hidden="true"
          className="inline-block will-change-transform"
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
};

export default SplitText;
