"use client";

import { useState } from "react";
import { Workspace, WeeklyPoint, ChannelStats, UserStats, Governance } from "../lib/types";
import StatCard from "./StatCard";
import TrendChart from "./TrendChart";

interface Props {
  workspace: Workspace;
  trend: WeeklyPoint[];
  channelStats: ChannelStats;
  userStats: UserStats;
  governance: Governance;
}

export default function OverviewTab({ workspace, trend, channelStats, userStats, governance }: Props) {
  const [chartMode, setChartMode] = useState<"engagement" | "messages">("engagement");

  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="DAU / MAU"
          value={`${workspace.dau_mau_ratio}%`}
          sub={`${workspace.dau.toLocaleString()} daily · ${workspace.mau.toLocaleString()} monthly`}
          accent="text-violet-400"
        />
        <StatCard
          label="Active Users (30d)"
          value={userStats.active_30d.toLocaleString()}
          sub={`${userStats.adoption_pct}% adoption of ${userStats.total_licensed.toLocaleString()} licensed`}
        />
        <StatCard
          label="Messages (30d)"
          value={workspace.messages_30d.toLocaleString()}
          sub={`Thread rate ${workspace.thread_rate}%`}
        />
        <StatCard
          label="Active Channels"
          value={channelStats.active}
          sub={`of ${channelStats.total} total · ${channelStats.inactive} inactive`}
          accent="text-emerald-400"
        />
      </div>

      {/* Trend chart */}
      <div className="bg-[#1e2235] rounded-xl p-5 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-white">12-Week Trend</h2>
          <div className="flex gap-1 bg-slate-800 rounded-lg p-1">
            {(["engagement", "messages"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setChartMode(m)}
                className={`px-3 py-1 text-xs rounded-md transition-colors ${
                  chartMode === m ? "bg-violet-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {m === "engagement" ? "DAU / MAU" : "Messages"}
              </button>
            ))}
          </div>
        </div>
        <TrendChart data={trend} mode={chartMode} />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Platform features */}
        <div className="bg-[#1e2235] rounded-xl p-5 border border-slate-800">
          <h3 className="font-semibold text-white mb-4">Platform Activity (30d)</h3>
          <ul className="space-y-3 text-sm">
            {[
              { label: "Workflow Runs", value: workspace.workflow_runs_30d.toLocaleString() },
              { label: "Canvas Views", value: workspace.canvas_views_30d.toLocaleString() },
              { label: "Huddle Minutes", value: workspace.huddle_minutes_30d.toLocaleString() },
              { label: "Files Shared", value: workspace.files_shared_30d.toLocaleString() },
              { label: "Reactions", value: workspace.reactions_30d.toLocaleString() },
              { label: "App Integrations", value: workspace.app_integrations },
              { label: "Slack Connect Channels", value: workspace.slack_connect_channels },
            ].map(({ label, value }) => (
              <li key={label} className="flex justify-between">
                <span className="text-slate-400">{label}</span>
                <span className="text-white font-medium">{value}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Top channels */}
        <div className="bg-[#1e2235] rounded-xl p-5 border border-slate-800">
          <h3 className="font-semibold text-white mb-4">Top Channels by Messages</h3>
          <ul className="space-y-3">
            {channelStats.top_by_messages.map((c, i) => (
              <li key={c.name} className="flex items-center gap-3">
                <span className="text-slate-500 text-xs w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-200 truncate">#{c.name}</span>
                    <span className="text-slate-400 ml-2">{c.messages_30d.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-violet-500 rounded-full"
                      style={{
                        width: `${(c.messages_30d / channelStats.top_by_messages[0].messages_30d) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Governance snapshot */}
        <div className="bg-[#1e2235] rounded-xl p-5 border border-slate-800">
          <h3 className="font-semibold text-white mb-4">Governance Snapshot</h3>
          <ul className="space-y-3 text-sm">
            {[
              { label: "Inactive Channels", value: governance.inactive_channels, accent: governance.inactive_channels > 10 ? "text-amber-400" : "text-white" },
              { label: "No Purpose Set", value: governance.channels_no_purpose, accent: governance.channels_no_purpose > 5 ? "text-amber-400" : "text-white" },
              { label: "Naming Violations", value: governance.channels_naming_violation, accent: governance.channels_naming_violation > 0 ? "text-red-400" : "text-white" },
              { label: "Recommended Archives", value: governance.recommended_archives, accent: "text-white" },
              { label: "Private Channel %", value: `${governance.private_channel_pct}%`, accent: "text-white" },
              { label: "Avg Channel Age", value: `${governance.avg_channel_age_days}d`, accent: "text-white" },
            ].map(({ label, value, accent }) => (
              <li key={label} className="flex justify-between">
                <span className="text-slate-400">{label}</span>
                <span className={`font-medium ${accent}`}>{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
