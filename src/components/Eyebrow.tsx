
import type { HTMLAttributes, ReactNode } from "react";

type EyebrowVariant = "black" | "white";

type EyebrowProps = {
  children: ReactNode;
  variant?: EyebrowVariant;
} & HTMLAttributes<HTMLSpanElement>;

const baseClasses = "text-preset-10 uppercase";

const variantClasses: Record<EyebrowVariant, string> = {
  black: "text-neutral-600",
  white: "text-sun-50",
};

const Eyebrow = ({ children, variant = "black", className = "", ...props }: EyebrowProps) => {
  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`.trim()} {...props}>
      {children}
    </span>
  );
};

export default Eyebrow;