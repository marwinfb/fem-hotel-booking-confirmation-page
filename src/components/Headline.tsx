import type { HTMLAttributes, ReactNode } from "react";

type HeadlineLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type HeadlineColorVariant = "dark" | "white";
type HeadlineStyleVariant = "normal" | "italic";

type HeadlineProps = {
  children: ReactNode;
  level?: HeadlineLevel;
  colorVariant?: HeadlineColorVariant;
  styleVariant?: HeadlineStyleVariant;
} & HTMLAttributes<HTMLHeadingElement>;

const levelClasses: Record<HeadlineLevel, string> = {
  h1: "text-[40px] leading-[1.2] tracking-[-0.5px]",
  h2: "text-[32px] leading-[1.2] tracking-[-0.25px]",
  h3: "text-[24px] leading-[1.4] tracking-[-0.2px]",
  h4: "text-[20px] leading-[1.4] tracking-[-0.1px]",
  h5: "text-[14px] leading-[1.4] tracking-[0px]",
  h6: "text-[18px] leading-[1.3] tracking-[-0.1px]",
};

const colorClasses: Record<HeadlineColorVariant, string> = {
  dark: "text-neutral-900",
  white: "text-sun-50",
};

const styleClasses: Record<HeadlineStyleVariant, string> = {
  normal: "not-italic",
  italic: "italic",
};

const baseClasses = "font-serif font-normal";

const Headline = ({
  children,
  level = "h2",
  colorVariant = "dark",
  styleVariant = "normal",
  className = "",
  ...props
}: HeadlineProps) => {
  const Tag = level;

  return (
    <Tag
      className={`${baseClasses} ${levelClasses[level]} ${colorClasses[colorVariant]} ${styleClasses[styleVariant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Headline;
