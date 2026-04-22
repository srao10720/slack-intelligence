"use client";

import { useState } from "react";
import { Channel, ChannelHealth, ChannelStats } from "../lib/types";
import { HEALTH_BADGE, HEALTH_LABELS } from "../lib/utils";

const FILTERS: { value: ChannelHealth | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "low_engagement", label: "Low Engagement" },
  { value: "inactive", label: "Inactive" },
  { value: "governance_issue", label: "Governance Issues" },
];

interface Props {
  channels: Channel[];
  stats: ChannelStats;
}

export default function ChannelsTab({ channels, stats }: Props) {
  const [filter, setFilter] = useState<ChannelHealth | "all">("all");

  const visible = filter === "all" ? channels : channels.filter((c) => c.health === filter);

  return (
    <div className="space-y-5">
      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Total", value: stats.total, color: "text-white" },
          { label: "Active", value: stats.active, color: "text-emerald-400" },
          { label: "Low Engagement", value: stats.low_engagement, color: "text-amber-400" },
          { label: "Inactive", value: stats.inactive, color: "text-slate-400" },
          { label: "Governance Issues", value: stats.governance_issues, color: "text-red-400" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-[#1e2235] rounded-xl p-4 border border-slate-800 text-center">
            <p className={`text-xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f.value
                ? "bg-violet-600 text-white"
                : "bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-sm text-slate-500 self-center">
          {visible.length} channel{visible.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Avg thread rate */}
      <p className="text-xs text-slate-500">
        Avg thread rate (active channels): <span className="text-slate-300">{stats.avg_thread_rate}%</span>
      </p>

      {/* Table */}
      <div className="bg-[#1e2235] rounded-xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-left">
                {["Channel", "Health", "Members", "Messages (30d)", "Thread Rate", "Active Posters", "Last Message", "Flag"].map((h) => (
                  <th key={h} className="px-4 py-3 text-xs text-slate-400 font-medium uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((c) => (
                <tr key={c.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <span className="text-slate-100 font-medium">#{c.name}</span>
                      {c.is_private && (
                        <span className="ml-2 text-xs text-slate-500">private</span>
                      )}
                      {c.purpose && (
                        <p className="text-xs text-slate-500 mt-0.5 truncate max-w-[200px]">{c.purpose}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ring-1 ${HEALTH_BADGE[c.health]}`}>
                      {HEALTH_LABELS[c.health]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{c.member_count.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-300">{c.messages_30d.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-300">{c.thread_rate}%</td>
                  <td className="px-4 py-3 text-slate-300">{c.active_posters_30d}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">
                    {c.last_message_days_ago === 0
                      ? "Today"
                      : c.last_message_days_ago === 1
                      ? "Yesterday"
                      : `${c.last_message_days_ago}d ago`}
                  </td>
                  <td className="px-4 py-3">
                    {c.governance_flag ? (
                      <span className="text-xs text-amber-400 max-w-[180px] inline-block truncate" title={c.governance_flag}>
                        {c.governance_flag}
                      </span>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
