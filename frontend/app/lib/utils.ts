import { ChannelHealth } from "./types";

export const HEALTH_LABELS: Record<ChannelHealth, string> = {
  active: "Active",
  low_engagement: "Low Engagement",
  inactive: "Inactive",
  governance_issue: "Governance Issue",
};

export const HEALTH_COLORS: Record<ChannelHealth, string> = {
  active: "bg-emerald-500",
  low_engagement: "bg-amber-400",
  inactive: "bg-slate-400",
  governance_issue: "bg-red-500",
};

export const HEALTH_TEXT: Record<ChannelHealth, string> = {
  active: "text-emerald-400",
  low_engagement: "text-amber-400",
  inactive: "text-slate-400",
  governance_issue: "text-red-400",
};

export const HEALTH_BADGE: Record<ChannelHealth, string> = {
  active: "bg-emerald-900/40 text-emerald-400 ring-emerald-500/30",
  low_engagement: "bg-amber-900/40 text-amber-400 ring-amber-500/30",
  inactive: "bg-slate-800 text-slate-400 ring-slate-600/30",
  governance_issue: "bg-red-900/40 text-red-400 ring-red-500/30",
};

export const IMPACT_BADGE: Record<string, string> = {
  high: "bg-red-900/40 text-red-400 ring-red-500/30",
  medium: "bg-amber-900/40 text-amber-400 ring-amber-500/30",
  low: "bg-emerald-900/40 text-emerald-400 ring-emerald-500/30",
};

export const MATURITY_COLOR = [
  "bg-slate-600",
  "bg-blue-600",
  "bg-violet-600",
  "bg-indigo-500",
  "bg-emerald-500",
];

export function formatWeek(w: string): string {
  const d = new Date(w);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function pct(a: number, b: number): string {
  if (b === 0) return "0%";
  return `${Math.round((a / b) * 100)}%`;
}
