import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  initial?: false | "hidden";
}

const BlurFadeText: React.FC<BlurFadeTextProps> = ({
  text,
  className,
  duration = 0.4,
  delay = 0,
  yOffset = 8,
  initial = "hidden",
}) => {
  const [isVisible, setIsVisible] = useState(initial === false);

  useEffect(() => {
    if (initial === false) return;
    const timer = setTimeout(() => setIsVisible(true), 20);
    return () => clearTimeout(timer);
  }, [initial]);

  if (initial === false) {
    return <span className={cn("inline-block", className)}>{text}</span>;
  }

  return (
    <span
      className={cn("inline-block", className)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : `translateY(${yOffset}px)`,
        transitionProperty: "opacity, transform",
        transitionDuration: `${duration}s`,
        transitionDelay: `${delay}s`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
    >
      {text}
    </span>
  );
};

export default BlurFadeText;
