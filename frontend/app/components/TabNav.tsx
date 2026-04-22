"use client";

export type Tab = "overview" | "channels" | "users" | "adoption" | "advisor";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "channels", label: "Channels" },
  { id: "users", label: "Users" },
  { id: "adoption", label: "Feature Adoption" },
  { id: "advisor", label: "AI Advisor" },
];

interface Props {
  active: Tab;
  onChange: (t: Tab) => void;
}

export default function TabNav({ active, onChange }: Props) {
  return (
    <div className="border-b border-slate-800 bg-[#1a1d2e]">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex gap-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                active === t.id
                  ? "border-violet-500 text-violet-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
