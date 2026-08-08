"use client";

import { useId, type InputHTMLAttributes } from "react";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: "lock" | "help";
  bg?: "white" | "none";
}

/** Shopify-style floating-label text input. */
export function Field({
  label,
  icon,
  bg = "none",
  className = "",
  ...props
}: FieldProps) {
  const id = useId();
  return (
    <div className={`relative ${className}`}>
      <input
        id={id}
        placeholder=" "
        {...props}
        className={`peer h-[52px] w-full rounded-md border border-[#d9d9d9] px-3 pt-4 text-sm text-[#1a1a1a] outline-none transition-shadow placeholder:text-transparent focus:border-cobalt-600 focus:shadow-[0_0_0_1px_#1b2fd9] ${
          bg === "white" ? "bg-white" : "bg-white"
        } ${icon ? "pr-10" : ""}`}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#707070] transition-[top,font-size] duration-150 ease-out peer-focus:top-[13px] peer-focus:text-[11px] peer-[:not(:placeholder-shown)]:top-[13px] peer-[:not(:placeholder-shown)]:text-[11px]"
      >
        {label}
      </label>
      {icon === "lock" && (
        <svg
          aria-hidden="true"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#707070]"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="4" y="10" width="16" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 1 1 8 0v3" />
        </svg>
      )}
      {icon === "help" && (
        <svg
          aria-hidden="true"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#707070]"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 .9-1 1.7" strokeLinecap="round" />
          <circle cx="12" cy="16.5" r="0.5" fill="currentColor" />
        </svg>
      )}
    </div>
  );
}

interface SelectProps {
  label: string;
  name: string;
  options: string[];
  autoComplete?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export function Select({
  label,
  name,
  options,
  autoComplete,
  required,
  value,
  onChange,
}: SelectProps) {
  const id = useId();
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        autoComplete={autoComplete}
        required={required}
        value={value}
        onChange={onChange}
        defaultValue={value === undefined ? options[0] : undefined}
        className="h-[52px] w-full appearance-none rounded-md border border-[#d9d9d9] bg-white px-3 pt-4 text-sm text-[#1a1a1a] outline-none focus:border-cobalt-600 focus:shadow-[0_0_0_1px_#1b2fd9]"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-3 top-[13px] text-[11px] text-[#707070]"
      >
        {label}
      </label>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#707070]"
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M2 4.5 6 8.5 10 4.5" />
      </svg>
    </div>
  );
}
