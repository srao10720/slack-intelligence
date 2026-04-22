export interface Workspace {
  name: string; domain: string; plan: string;
  total_users: number; active_users_30d: number;
  dau: number; mau: number; dau_mau_ratio: number;
  total_channels: number; inactive_channels_30d: number; archived_channels: number;
  messages_30d: number; threads_30d: number; thread_rate: number;
  workflow_runs_30d: number; canvas_views_30d: number; lists_items_30d: number;
  app_integrations: number; slack_connect_channels: number;
  huddle_minutes_30d: number; files_shared_30d: number; reactions_30d: number;
}

export interface WeeklyPoint {
  week: string; dau: number; mau: number; messages: number; workflow_runs: number;
}

export type ChannelHealth = "active" | "low_engagement" | "inactive" | "governance_issue";

export interface Channel {
  id: string; name: string; purpose: string;
  is_private: boolean; member_count: number;
  messages_30d: number; threads_30d: number; thread_rate: number;
  reactions_30d: number; active_posters_30d: number;
  canvas_count: number; last_message_days_ago: number;
  days_since_created: number;
  health: ChannelHealth;
  governance_flag: string | null;
}

export interface ChannelStats {
  total: number; active: number; inactive: number;
  governance_issues: number; low_engagement: number; with_flags: number;
  avg_thread_rate: number;
  top_by_messages: { name: string; messages_30d: number }[];
}

export interface AtRiskUser {
  id: string; name: string; email: string;
  department: string; role: string;
  days_inactive: number; last_seen_channel: string; licensed: boolean;
}

export interface UserStats {
  total_licensed: number; active_30d: number; adoption_pct: number;
  dau: number; mau: number; dau_mau_ratio: number;
  at_risk_count: number; at_risk_pct: number;
}

export interface FeatureData {
  label: string; description: string;
  adoption_pct: number; monthly_views: number; active_creators: number;
  top_channels: string[]; maturity: string;
  benchmark_pct: number; insight: string;
}

export interface Governance {
  total_channels: number; inactive_channels: number;
  channels_no_purpose: number; channels_naming_violation: number;
  channels_over_threshold: number; private_channel_pct: number;
  avg_channel_age_days: number; recommended_archives: number;
  naming_convention: string;
}

export interface AdvisorPriority {
  area: string; finding: string; action: string; impact: "high" | "medium" | "low";
}

export interface AdvisorReport {
  overall_health: "good" | "fair" | "poor";
  summary: string;
  priorities: AdvisorPriority[];
  quick_wins: string[];
  cached: boolean;
}
