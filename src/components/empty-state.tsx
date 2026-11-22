import type { ReactNode } from "react";

type EmptyStateProps = {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div
      className="flex min-h-64 flex-col items-center justify-center border text-center"
      style={{ borderColor: "var(--border)" }}
    >
      <h2 className="text-2xl tracking-tight">{title}</h2>
      {description ? (
        <p className="mt-3 max-w-sm text-sm leading-6" style={{ color: "var(--secondary)" }}>
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
