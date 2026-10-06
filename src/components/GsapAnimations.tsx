"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface GsapRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  className?: string;
}

export const GsapReveal: React.FC<GsapRevealProps> = ({
  children,
  delay = 0,
  direction = "up",
  duration = 0.8,
  className = "",
}) => {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = elRef.current;
    if (!element) return;

    let x = 0;
    let y = 0;
    if (direction === "up") y = 24;
    if (direction === "down") y = -24;
    if (direction === "left") x = 24;
    if (direction === "right") x = -24;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { opacity: 0, x, y },
        { opacity: 1, x: 0, y: 0, duration, delay, ease: "power2.out" }
      );
    });

    return () => ctx.revert();
  }, [delay, direction, duration]);

  return (
    <div ref={elRef} className={className}>
      {children}
    </div>
  );
};

export const GsapScrollReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  yOffset?: number;
}> = ({ children, className = "", stagger = 0.1, yOffset = 24 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const targets = container.children;
            if (targets.length) {
              gsap.fromTo(
                targets,
                { opacity: 0, y: yOffset },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.65,
                  stagger,
                  ease: "power2.out",
                }
              );
            }
            observer.unobserve(container);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.1 }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [hasAnimated, stagger, yOffset]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};

export const GsapCounter: React.FC<{
  targetValue: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}> = ({ targetValue, suffix = "", decimals = 0, duration = 1.6, className = "" }) => {
  const counterRef = useRef<HTMLSpanElement>(null);
  const [hasRun, setHasRun] = useState(false);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasRun) {
            setHasRun(true);
            const obj = { val: 0 };
            gsap.to(obj, {
              val: targetValue,
              duration,
              ease: "power2.out",
              onUpdate: () => {
                if (el) {
                  el.innerText =
                    decimals > 0 ? obj.val.toFixed(decimals) + suffix : Math.floor(obj.val) + suffix;
                }
              },
            });
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [targetValue, suffix, decimals, duration, hasRun]);

  return (
    <span ref={counterRef} className={className}>
      {decimals > 0 ? targetValue.toFixed(decimals) + suffix : targetValue + suffix}
    </span>
  );
};

export const GsapFloat: React.FC<{
  children: React.ReactNode;
  className?: string;
  yDistance?: number;
  duration?: number;
}> = ({ children, className = "", yDistance = 6, duration = 2.5 }) => {
  const floatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = floatRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: -yDistance,
        duration,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });

    return () => ctx.revert();
  }, [yDistance, duration]);

  return (
    <div ref={floatRef} className={className}>
      {children}
    </div>
  );
};
