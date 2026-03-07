interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const configs: Record<string, { bg: string; text: string; label: string; animate?: boolean }> = {
    verified: { bg: "bg-success-light", text: "text-success", label: "✓ VERIFIED" },
    flagged: { bg: "bg-danger-light", text: "text-danger", label: "⚠ FLAGGED", animate: true },
    pending: { bg: "bg-warning-light", text: "text-warning", label: "⏳ PENDING" },
    resolved: { bg: "bg-muted", text: "text-muted-foreground", label: "✓ RESOLVED" },
    warning_sent: { bg: "bg-warning-light", text: "text-orange", label: "⚡ WARNING SENT" },
    confirmed: { bg: "bg-success-light", text: "text-success", label: "✓ CONFIRMED" },
  };
  const config = configs[status] || configs.pending;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide ${config.bg} ${config.text} ${config.animate ? "animate-pulse-scale" : ""}`}>
      {config.label}
    </span>
  );
}
