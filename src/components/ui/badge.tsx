import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "error" | "info";
  size?: "sm" | "md";
}

export function Badge({
  variant = "default",
  size = "md",
  className = "",
  children,
  ...props
}: BadgeProps) {
  const baseStyles = `
    inline-flex items-center justify-center font-semibold rounded-full
    transition-colors duration-200
  `.replace(/\s+/g, " ").trim();

  const variants = {
    default: "bg-neutral-100 text-neutral-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-amber-100 text-amber-700",
    error: "bg-red-100 text-red-700",
    info: "bg-blue-100 text-blue-700",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-3 py-1 text-xs",
  };

  return (
    <span
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: "pending" | "processing" | "completed" | "failed";
}

export function StatusBadge({
  status,
  className = "",
  ...props
}: StatusBadgeProps) {
  const config = {
    pending: {
      variant: "warning" as const,
      label: "Pendiente",
      dot: "bg-amber-500",
    },
    processing: {
      variant: "info" as const,
      label: "Procesando",
      dot: "bg-blue-500 animate-pulse",
    },
    completed: {
      variant: "success" as const,
      label: "Completado",
      dot: "bg-green-500",
    },
    failed: {
      variant: "error" as const,
      label: "Fallido",
      dot: "bg-red-500",
    },
  };

  const { variant, label, dot } = config[status];

  return (
    <Badge variant={variant} className={`gap-1.5 ${className}`} {...props}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </Badge>
  );
}