import { Workspace } from "../lib/types";

export default function Header({ workspace }: { workspace: Workspace }) {
  return (
    <header className="border-b border-slate-800 bg-[#1a1d2e]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-violet-600 flex items-center justify-center font-bold text-white text-sm">
            SI
          </div>
          <div>
            <h1 className="font-semibold text-white leading-tight">
              Slack Intelligence
            </h1>
            <p className="text-xs text-slate-400">{workspace.name} · {workspace.domain}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
            {workspace.plan} plan
          </span>
          <span className="text-slate-500">
            {workspace.total_users.toLocaleString()} licensed seats
          </span>
        </div>
      </div>
    </header>
  );
}
