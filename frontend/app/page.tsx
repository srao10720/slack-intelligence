"use client";

import { useEffect, useState } from "react";
import { Tab } from "./components/TabNav";
import {
  Workspace, WeeklyPoint, Channel, ChannelStats,
  AtRiskUser, UserStats, FeatureData, Governance,
} from "./lib/types";
import {
  fetchWorkspace, fetchTrend, fetchChannels, fetchChannelStats,
  fetchAtRiskUsers, fetchUserStats, fetchAdoption, fetchGovernance,
} from "./lib/api";

import Header from "./components/Header";
import TabNav from "./components/TabNav";
import OverviewTab from "./components/OverviewTab";
import ChannelsTab from "./components/ChannelsTab";
import UsersTab from "./components/UsersTab";
import AdoptionTab from "./components/AdoptionTab";
import AdvisorTab from "./components/AdvisorTab";

interface DashboardData {
  workspace: Workspace;
  trend: WeeklyPoint[];
  channels: Channel[];
  channelStats: ChannelStats;
  atRiskUsers: AtRiskUser[];
  userStats: UserStats;
  adoption: Record<string, FeatureData>;
  governance: Governance;
}

export default function HomePage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("overview");

  useEffect(() => {
    Promise.all([
      fetchWorkspace(),
      fetchTrend(),
      fetchChannels(),
      fetchChannelStats(),
      fetchAtRiskUsers(),
      fetchUserStats(),
      fetchAdoption(),
      fetchGovernance(),
    ])
      .then(([workspace, trend, channels, channelStats, atRiskUsers, userStats, adoption, governance]) => {
        setData({ workspace, trend, channels, channelStats, atRiskUsers, userStats, adoption, governance });
      })
      .catch((e: Error) => setError(e.message));
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-900/20 border border-red-800/40 rounded-xl p-8 text-center max-w-md">
          <p className="text-red-400 font-semibold mb-2">Failed to load dashboard</p>
          <p className="text-slate-400 text-sm">{error}</p>
          <p className="text-slate-500 text-xs mt-3">Make sure the backend is running on port 8002</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-400 text-sm">Loading workspace data…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1117]">
      <Header workspace={data.workspace} />
      <TabNav active={tab} onChange={setTab} />

      <main className="max-w-7xl mx-auto px-6 py-6">
        {tab === "overview" && (
          <OverviewTab
            workspace={data.workspace}
            trend={data.trend}
            channelStats={data.channelStats}
            userStats={data.userStats}
            governance={data.governance}
          />
        )}
        {tab === "channels" && (
          <ChannelsTab channels={data.channels} stats={data.channelStats} />
        )}
        {tab === "users" && (
          <UsersTab users={data.atRiskUsers} stats={data.userStats} />
        )}
        {tab === "adoption" && (
          <AdoptionTab features={data.adoption} />
        )}
        {tab === "advisor" && <AdvisorTab />}
      </main>
    </div>
  );
}
