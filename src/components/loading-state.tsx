type LoadingStateProps = {
  label?: string;
};

export function LoadingState({ label = "Loading" }: LoadingStateProps) {
  return (
    <div className="flex min-h-48 items-center justify-center" role="status" aria-live="polite">
      <div className="flex items-center gap-3">
        <span
          className="size-2 animate-pulse"
          style={{ background: "var(--accent)" }}
          aria-hidden="true"
        />
        <span className="text-sm" style={{ color: "var(--secondary)" }}>
          {label}
        </span>
      </div>
    </div>
  );
}
