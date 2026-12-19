"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

type Props = {
  children?: ReactNode;
  as?: ElementType;
  className?: string;
  /** ms before the animation starts once in view */
  delay?: number;
  variant?: "up" | "fade" | "left" | "right" | "scale" | "mask" | "none";
  style?: CSSProperties;
  id?: string;
};

/**
 * Adds `is-visible` once the element scrolls into view, driving the
 * `.reveal` / `.mask-reveal` / `.line-draw` CSS transitions in globals.css.
 */
export default function Reveal({ children, as: Tag = "div", className = "", delay = 0, variant = "up", style, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const base = variant === "mask" ? "mask-reveal" : variant === "none" ? "" : "reveal";
  return (
    <Tag
      ref={ref}
      id={id}
      data-variant={variant}
      className={`${base} ${className}`}
      style={{ ...style, ["--delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
