import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = "", id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-semibold uppercase tracking-wider text-neutral-500"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            h-12 w-full rounded-lg border bg-white px-4
            text-sm text-neutral-950 placeholder:text-neutral-400
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-neutral-950
            disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-400
            ${error
              ? "border-red-500 focus:ring-red-500 focus:border-red-500"
              : "border-neutral-300 hover:border-neutral-400"
            }
            ${className}
          `.replace(/\s+/g, " ").trim()}
          {...props}
        />
        {error && (
          <p className="text-xs text-red-600 font-medium">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-neutral-500">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: Array<{ value: string; label: string }>;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, hint, options, className = "", id, ...props }, ref) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-xs font-semibold uppercase tracking-wider text-neutral-500"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={`
            h-12 w-full rounded-lg border bg-white px-3
            text-sm text-neutral-950
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-neutral-950
            disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-400
            ${error
              ? "border-red-500 focus:ring-red-500 focus:border-red-500"
              : "border-neutral-300 hover:border-neutral-400"
            }
            ${className}
          `.replace(/\s+/g, " ").trim()}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="text-xs text-red-600 font-medium">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-neutral-500">{hint}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className = "", id, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-xs font-semibold uppercase tracking-wider text-neutral-500"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={`
            min-h-[120px] w-full rounded-lg border bg-white px-4 py-3
            text-sm text-neutral-950 placeholder:text-neutral-400
            transition-all duration-200 resize-y
            focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-neutral-950
            disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-400
            ${error
              ? "border-red-500 focus:ring-red-500 focus:border-red-500"
              : "border-neutral-300 hover:border-neutral-400"
            }
            ${className}
          `.replace(/\s+/g, " ").trim()}
          {...props}
        />
        {error && (
          <p className="text-xs text-red-600 font-medium">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-neutral-500">{hint}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";