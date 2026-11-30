import React from "react";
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
}) => {
  return <span className={cn("inline-block", className)}>{text}</span>;
};

export default BlurFadeText;
