import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function PrimaryButton({ className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center px-6 text-sm font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 ${className}`}
      style={{ background: "var(--foreground)", color: "var(--surface)" }}
      {...props}
    />
  );
}

export function SecondaryButton({ className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center border px-6 text-sm font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 ${className}`}
      style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
      {...props}
    />
  );
}
