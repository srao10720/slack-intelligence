import { AtRiskUser, UserStats } from "../lib/types";
import StatCard from "./StatCard";

interface Props {
  users: AtRiskUser[];
  stats: UserStats;
}

function urgencyColor(days: number): string {
  if (days >= 45) return "text-red-400";
  if (days >= 30) return "text-amber-400";
  return "text-slate-300";
}

export default function UsersTab({ users, stats }: Props) {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Licensed"
          value={stats.total_licensed.toLocaleString()}
          sub={`${stats.active_30d.toLocaleString()} active last 30 days`}
        />
        <StatCard
          label="Adoption Rate"
          value={`${stats.adoption_pct}%`}
          sub="% of licensed users active"
          accent={stats.adoption_pct >= 80 ? "text-emerald-400" : stats.adoption_pct >= 60 ? "text-amber-400" : "text-red-400"}
        />
        <StatCard
          label="DAU/MAU Ratio"
          value={`${stats.dau_mau_ratio}%`}
          sub={`${stats.dau.toLocaleString()} DAU · ${stats.mau.toLocaleString()} MAU`}
          accent="text-violet-400"
        />
        <StatCard
          label="At-Risk Users"
          value={stats.at_risk_count}
          sub={`${stats.at_risk_pct}% of licensed seats`}
          accent="text-red-400"
        />
      </div>

      {/* At-risk explanation */}
      <div className="bg-amber-900/20 border border-amber-800/40 rounded-xl p-4 text-sm text-amber-300">
        <strong>At-risk users</strong> are licensed seats with no activity in 14+ days.
        These represent potential churn risk and wasted license spend. Consider outreach or license reclamation.
      </div>

      {/* Table */}
      <div className="bg-[#1e2235] rounded-xl border border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800">
          <h2 className="font-semibold text-white">
            At-Risk Users
            <span className="ml-2 text-sm font-normal text-slate-400">({users.length} users)</span>
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-left">
                {["Name", "Email", "Department", "Role", "Days Inactive", "Last Seen In", "Licensed"].map((h) => (
                  <th key={h} className="px-4 py-3 text-xs text-slate-400 font-medium uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-100">{u.name}</td>
                  <td className="px-4 py-3 text-slate-400">{u.email}</td>
                  <td className="px-4 py-3 text-slate-300">{u.department}</td>
                  <td className="px-4 py-3 text-slate-300">{u.role}</td>
                  <td className={`px-4 py-3 font-semibold ${urgencyColor(u.days_inactive)}`}>
                    {u.days_inactive}d
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs">
                    {u.last_seen_channel ? `#${u.last_seen_channel}` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      u.licensed
                        ? "bg-violet-900/40 text-violet-400"
                        : "bg-slate-800 text-slate-500"
                    }`}>
                      {u.licensed ? "Yes" : "No"}
                    </span>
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
