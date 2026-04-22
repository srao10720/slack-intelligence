import { FeatureData } from "../lib/types";

interface Props {
  features: Record<string, FeatureData>;
}

function maturityColor(m: string): string {
  const map: Record<string, string> = {
    nascent: "bg-slate-600",
    growing: "bg-blue-600",
    established: "bg-violet-600",
    advanced: "bg-emerald-600",
  };
  return map[m.toLowerCase()] ?? "bg-slate-600";
}

function adoptionColor(pct: number, benchmark: number): string {
  if (pct >= benchmark) return "bg-emerald-500";
  if (pct >= benchmark * 0.7) return "bg-amber-500";
  return "bg-red-500";
}

export default function AdoptionTab({ features }: Props) {
  const items = Object.values(features);
  const aboveBenchmark = items.filter((f) => f.adoption_pct >= f.benchmark_pct).length;

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#1e2235] rounded-xl p-5 border border-slate-800 text-center">
          <p className="text-2xl font-bold text-white">{items.length}</p>
          <p className="text-xs text-slate-400 mt-1">Features Tracked</p>
        </div>
        <div className="bg-[#1e2235] rounded-xl p-5 border border-slate-800 text-center">
          <p className="text-2xl font-bold text-emerald-400">{aboveBenchmark}</p>
          <p className="text-xs text-slate-400 mt-1">At or Above Benchmark</p>
        </div>
        <div className="bg-[#1e2235] rounded-xl p-5 border border-slate-800 text-center">
          <p className="text-2xl font-bold text-amber-400">{items.length - aboveBenchmark}</p>
          <p className="text-xs text-slate-400 mt-1">Below Benchmark</p>
        </div>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((f) => {
          const barColor = adoptionColor(f.adoption_pct, f.benchmark_pct);
          const gap = f.adoption_pct - f.benchmark_pct;

          return (
            <div key={f.label} className="bg-[#1e2235] rounded-xl p-5 border border-slate-800">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-white">{f.label}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{f.description}</p>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-medium text-white ${maturityColor(f.maturity)}`}>
                  {f.maturity}
                </span>
              </div>

              {/* Adoption bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                  <span>Adoption</span>
                  <span>
                    <span className="font-semibold text-white">{f.adoption_pct}%</span>
                    {" "}
                    <span className={gap >= 0 ? "text-emerald-400" : "text-red-400"}>
                      ({gap >= 0 ? "+" : ""}{gap}% vs benchmark)
                    </span>
                  </span>
                </div>
                <div className="relative h-2.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`absolute left-0 top-0 h-full rounded-full transition-all ${barColor}`}
                    style={{ width: `${Math.min(f.adoption_pct, 100)}%` }}
                  />
                  {/* Benchmark marker */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white/40"
                    style={{ left: `${Math.min(f.benchmark_pct, 100)}%` }}
                    title={`Benchmark: ${f.benchmark_pct}%`}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0%</span>
                  <span>Benchmark: {f.benchmark_pct}%</span>
                </div>
              </div>

              {/* Meta row */}
              <div className="flex gap-4 text-xs text-slate-400 mb-3">
                <span>{f.monthly_views.toLocaleString()} monthly views</span>
                <span>{f.active_creators} active creators</span>
              </div>

              {/* Insight */}
              <p className="text-xs text-slate-300 bg-slate-800/60 rounded-lg p-2.5 leading-relaxed">
                {f.insight}
              </p>

              {/* Top channels */}
              {f.top_channels.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs text-slate-500 mb-1.5">Top channels</p>
                  <div className="flex flex-wrap gap-1.5">
                    {f.top_channels.map((ch) => (
                      <span key={ch} className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded text-xs">
                        #{ch}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
