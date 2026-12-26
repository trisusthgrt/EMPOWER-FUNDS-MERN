import React from "react";
import { formatCurrency } from "../../lib/format";
import AnimatedNumber from "../common/animated-number";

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
    <div className="ef-card group p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-primary/30 hover:shadow-card-hover hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
          {title}
        </span>
        {icon && (
          <div
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ef-icon-pop ${toneClasses[tone]}`}
          >
            {icon}
          </div>
        )}
      </div>

      <div>
        <p className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight tabular-nums leading-none">
          <AnimatedNumber
            value={value || 0}
            formatter={(val) =>
              showCurrency
                ? formatCurrency(Math.round(val))
                : new Intl.NumberFormat("en-US").format(Math.round(val))
            }
          />
        </p>
        {caption && <p className="text-xs text-ink-muted mt-2">{caption}</p>}
      </div>
    </div>
  );
}

export default ReportCard;
