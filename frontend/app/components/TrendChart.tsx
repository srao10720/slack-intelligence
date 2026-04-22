"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { WeeklyPoint } from "../lib/types";
import { formatWeek } from "../lib/utils";

interface Props {
  data: WeeklyPoint[];
  mode: "engagement" | "messages";
}

export default function TrendChart({ data, mode }: Props) {
  const formatted = data.map((d) => ({ ...d, week: formatWeek(d.week) }));

  if (mode === "engagement") {
    return (
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={formatted} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3a" />
          <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#64748b" }} />
          <YAxis tick={{ fontSize: 11, fill: "#64748b" }} />
          <Tooltip
            contentStyle={{ background: "#1e2235", border: "1px solid #334155", borderRadius: 8 }}
            labelStyle={{ color: "#94a3b8" }}
          />
          <Legend wrapperStyle={{ fontSize: 12, color: "#94a3b8" }} />
          <Line type="monotone" dataKey="dau" stroke="#8b5cf6" strokeWidth={2} dot={false} name="DAU" />
          <Line type="monotone" dataKey="mau" stroke="#22d3ee" strokeWidth={2} dot={false} name="MAU" />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={formatted} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3a" />
        <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#64748b" }} />
        <YAxis tick={{ fontSize: 11, fill: "#64748b" }} />
        <Tooltip
          contentStyle={{ background: "#1e2235", border: "1px solid #334155", borderRadius: 8 }}
          labelStyle={{ color: "#94a3b8" }}
          formatter={(v) => [Number(v).toLocaleString(), ""]}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: "#94a3b8" }} />
        <Line type="monotone" dataKey="messages" stroke="#f59e0b" strokeWidth={2} dot={false} name="Messages" />
        <Line type="monotone" dataKey="workflow_runs" stroke="#34d399" strokeWidth={2} dot={false} name="Workflow Runs" />
      </LineChart>
    </ResponsiveContainer>
  );
}
