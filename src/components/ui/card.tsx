import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outlined" | "flat";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

export function Card({
  variant = "default",
  padding = "lg",
  className = "",
  children,
  ...props
}: CardProps) {
  const baseStyles = `
    relative overflow-hidden rounded-2xl transition-all duration-300 ease-out
    transform will-change-transform
  `.replace(/\s+/g, " ").trim();

  const variants = {
    default: `
      bg-white border border-neutral-100 shadow-sm
      hover:shadow-xl hover:border-neutral-200 hover:-translate-y-1
    `,
    elevated: `
      bg-white shadow-lg shadow-neutral-950/5
      hover:shadow-2xl hover:shadow-neutral-950/10 hover:-translate-y-1
    `,
    outlined: `
      bg-transparent border-2 border-neutral-200
      hover:border-neutral-400 hover:-translate-y-1
    `,
    flat: `
      bg-neutral-50 border border-transparent
      hover:bg-white hover:shadow-md hover:-translate-y-1
    `,
  };

  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    xl: "p-10",
  };

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  as: Tag = "h3",
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & { as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" }) {
  return (
    <Tag
      className={`text-xl font-semibold tracking-tight text-neutral-950 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardDescription({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={`text-sm leading-relaxed text-neutral-600 ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex items-center gap-3 pt-6 border-t border-neutral-100 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
