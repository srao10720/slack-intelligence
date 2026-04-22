import {
  Workspace, WeeklyPoint, Channel, ChannelStats,
  AtRiskUser, UserStats, FeatureData, Governance, AdvisorReport,
} from "./types";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8002";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return res.json();
}

export const fetchWorkspace = () => get<Workspace>("/workspace");
export const fetchTrend = () => get<WeeklyPoint[]>("/trend");
export const fetchChannels = (health = "all") =>
  get<Channel[]>(`/channels?health=${health}`);
export const fetchChannelStats = () => get<ChannelStats>("/channels/stats");
export const fetchAtRiskUsers = () => get<AtRiskUser[]>("/users/at-risk");
export const fetchUserStats = () => get<UserStats>("/users/stats");
export const fetchAdoption = () => get<Record<string, FeatureData>>("/adoption");
export const fetchGovernance = () => get<Governance>("/governance");

export async function generateAdvisorReport(): Promise<AdvisorReport> {
  const res = await fetch(`${BASE}/advisor`, { method: "POST", cache: "no-store" });
  if (!res.ok) throw new Error(`/advisor → ${res.status}`);
  return res.json();
}
