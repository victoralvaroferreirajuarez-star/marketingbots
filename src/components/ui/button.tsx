import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center font-medium
    transform transition-all duration-300 ease-out
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-950
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
  `.replace(/\s+/g, " ").trim();

  const variants = {
    primary: `
      bg-neutral-950 text-white 
      hover:bg-neutral-800 hover:shadow-lg hover:-translate-y-0.5
      active:bg-neutral-900 active:translate-y-0
      focus:ring-neutral-950
    `,
    secondary: `
      bg-white text-neutral-950 border border-neutral-200 shadow-sm
      hover:bg-neutral-50 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5
      active:bg-neutral-100 active:translate-y-0
      focus:ring-neutral-950
    `,
    outline: `
      bg-transparent text-neutral-950 border-2 border-neutral-950
      hover:bg-neutral-950 hover:text-white hover:shadow-lg hover:-translate-y-0.5
      active:bg-neutral-800 active:translate-y-0
      focus:ring-neutral-950
    `,
    ghost: `
      bg-transparent text-neutral-600 
      hover:text-neutral-950 hover:bg-neutral-100 hover:-translate-y-0.5
      active:bg-neutral-200 active:translate-y-0
      focus:ring-neutral-400
    `,
  };

  const sizes = {
    sm: "h-9 px-4 text-xs rounded-lg gap-2",
    md: "h-11 px-6 text-sm rounded-xl gap-2.5",
    lg: "h-14 px-8 text-base rounded-2xl gap-3",
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function LinkButton({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: LinkButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center font-medium
    transform transition-all duration-300 ease-out no-underline
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-950
  `.replace(/\s+/g, " ").trim();

  const variants = {
    primary: `
      bg-neutral-950 text-white 
      hover:bg-neutral-800 hover:shadow-lg hover:-translate-y-0.5
      active:translate-y-0 active:bg-neutral-900
      focus:ring-neutral-950
    `,
    secondary: `
      bg-white text-neutral-950 border border-neutral-200 shadow-sm
      hover:bg-neutral-50 hover:border-neutral-300 hover:shadow-md hover:-translate-y-0.5
      active:translate-y-0 active:bg-neutral-100
      focus:ring-neutral-950
    `,
    outline: `
      bg-transparent text-neutral-950 border-2 border-neutral-950
      hover:bg-neutral-950 hover:text-white hover:shadow-lg hover:-translate-y-0.5
      active:translate-y-0 active:bg-neutral-800
      focus:ring-neutral-950
    `,
    ghost: `
      bg-transparent text-neutral-600 
      hover:text-neutral-950 hover:bg-neutral-100 hover:-translate-y-0.5
      active:bg-neutral-200 active:translate-y-0
      focus:ring-neutral-400
    `,
  };

  const sizes = {
    sm: "h-9 px-4 text-xs rounded-lg gap-2",
    md: "h-11 px-6 text-sm rounded-xl gap-2.5",
    lg: "h-14 px-8 text-base rounded-2xl gap-3",
  };

  return (
    <a
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
