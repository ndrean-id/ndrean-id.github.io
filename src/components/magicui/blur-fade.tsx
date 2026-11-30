import React from "react";
import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  inViewMargin?: string;
  initial?: false | "hidden";
}

const BlurFade: React.FC<BlurFadeProps> = ({
  children,
  className,
}) => {
  return <div className={cn(className)}>{children}</div>;
};

export default BlurFade;
