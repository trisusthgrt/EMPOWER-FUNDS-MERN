import React from "react";
import { formatCurrency } from "../../lib/format";

function ReportCard({
  title,
  value,
  showCurrency = false,
  icon,
  caption,
  tone = "primary",
}: {
  title: string;
  value: number;
  showCurrency?: boolean;
  icon?: React.ReactNode;
  caption?: string;
  tone?: "primary" | "accent" | "emerald" | "slate";
}) {
  const toneClasses = {
    primary: "bg-primary-soft text-primary border-primary/15",
    accent: "bg-accent-soft text-accent border-accent/20",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    slate: "bg-canvas text-ink-secondary border-line",
  };

  return (
    <div className="ef-card p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:border-primary/25 hover:shadow-card-hover">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
          {title}
        </span>
        {icon && (
          <div
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${toneClasses[tone]}`}
          >
            {icon}
          </div>
        )}
      </div>

      <div>
        <p className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight tabular-nums leading-none">
          {showCurrency
            ? formatCurrency(value)
            : new Intl.NumberFormat("en-US").format(value || 0)}
        </p>
        {caption && <p className="text-xs text-ink-muted mt-2">{caption}</p>}
      </div>
    </div>
  );
}

export default ReportCard;
