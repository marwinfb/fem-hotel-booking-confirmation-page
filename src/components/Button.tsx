
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "solid" | "outline";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantClasses: Record<ButtonVariant, string> = { 
  solid: "bg-neutral-900 text-sun-50 border border-neutral-900 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-terracotta-600",
  outline: "bg-transparent text-neutral-900 border border-neutral-400 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-terracotta-600",
};

const baseClasses = "cursor-pointer inline-flex items-center justify-center rounded-full px-4 py-[10px] font-semibold font-sans text-[14px] leading-normal transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const Button = ({children, variant = "solid", className = "", type = "button", ...props}: ButtonProps) => {
  return (
    <button type={type} className={`${baseClasses} ${variantClasses[variant]} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
};

export default Button;