import dayjs from "dayjs";

export const CATEGORY_LABELS: Record<string, string> = {
  education: "Education",
  health: "Health",
  environment: "Environment",
  animals: "Animals",
  humanRights: "Human Rights",
  sports: "Sports",
};

export const formatCategory = (category?: string) => {
  if (!category) return "General";
  return (
    CATEGORY_LABELS[category] ||
    category
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (char) => char.toUpperCase())
  );
};

export const formatCurrency = (amount: number, maximumFractionDigits = 0) => {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
    maximumFractionDigits: Math.max(maximumFractionDigits, safe % 1 === 0 ? 0 : 2),
  }).format(safe);
};

export const getProgressPercent = (collected: number, target: number) => {
  if (!target || target <= 0) return 0;
  return Math.min(100, Number(((collected / target) * 100).toFixed(1)));
};

export const getInitials = (name?: string) => {
  if (!name) return "EF";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
};

export const getDaysRemaining = (endDate?: string) => {
  if (!endDate) return null;
  const diff = dayjs(endDate).startOf("day").diff(dayjs().startOf("day"), "day");
  return diff;
};

export const formatShortDate = (date?: string) => {
  if (!date) return "—";
  const parsed = dayjs(date);
  return parsed.isValid() ? parsed.format("MMM DD, YYYY") : "—";
};

export const formatDateTime = (date?: string) => {
  if (!date) return "—";
  const parsed = dayjs(date);
  return parsed.isValid() ? parsed.format("MMM DD, YYYY · h:mm A") : "—";
};

export const toDateInputValue = (date?: string) => {
  if (!date) return "";
  const parsed = dayjs(date);
  return parsed.isValid() ? parsed.format("YYYY-MM-DD") : "";
};
