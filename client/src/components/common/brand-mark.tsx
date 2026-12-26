import { HeartHandshake } from "lucide-react";

function BrandMark({
  variant = "dark",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const iconBox =
    size === "lg"
      ? "w-11 h-11 rounded-xl"
      : size === "sm"
      ? "w-8 h-8 rounded-lg"
      : "w-9 h-9 rounded-xl";
  const iconSize = size === "lg" ? 22 : size === "sm" ? 16 : 19;
  const textClass =
    size === "lg"
      ? "text-2xl tracking-tight"
      : size === "sm"
      ? "text-base tracking-tight"
      : "text-lg tracking-tight";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
          variant === "light"
            ? "bg-white/15 border border-white/20 text-white"
            : "bg-primary text-white shadow-sm"
        }`}
      >
        <HeartHandshake size={iconSize} strokeWidth={2.2} />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold ${textClass} ${
            variant === "light" ? "text-white" : "text-ink"
          }`}
        >
          Empower<span className={variant === "light" ? "text-[#F29F7E]" : "text-accent"}>Funds</span>
        </span>
      </div>
    </div>
  );
}

export default BrandMark;
