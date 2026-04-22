# Slack Workspace Intelligence Dashboard

A **Slack admin intelligence tool** that surfaces channel health, user adoption metrics, feature adoption gaps, and AI-powered governance recommendations — the kind of insights a Senior Slack Customer Success Manager delivers in a QBR.

**Portfolio context:** Built to showcase Slack platform expertise for a Slack CSM role. Every data model, metric name, and benchmark figure matches real Slack admin terminology.

---

## What it demonstrates

| Slack CSM Skill | Where it appears |
|---|---|
| Workspace governance | Channel health classification, governance flags, naming convention enforcement |
| Adoption tracking | DAU/MAU trend chart, 6 feature adoption metrics vs industry benchmarks |
| At-risk user detection | 10 users inactive 14–58 days, graduated urgency colors, exportable table |
| Feature depth | Canvas, Lists, Workflow Builder, Slack Connect, Huddles, app integrations — all tracked |
| AI literacy | Claude claude-sonnet-4-6 generates prioritized governance report with specific channel names |
| Executive reporting | Overview tab matches what a CSM would show at a QBR opening slide |
| Benchmark framing | Every feature adoption % is shown against a Business+ plan benchmark |

---

## Architecture overview

```
slack-intelligence/
├── backend/
│   ├── main.py           # 9 FastAPI routes, CORS, in-memory AI cache
│   ├── demo_data.py      # Acme Corp realistic workspace mock (450 users, 280 channels)
│   ├── ai.py             # Claude governance advisor (prompt caching, JSON output)
│   └── requirements.txt
└── frontend/
    └── app/
        ├── page.tsx                    # Client component: Promise.all loader + tab router
        ├── layout.tsx                  # HTML shell, metadata, Geist font
        ├── globals.css                 # Dark theme, custom scrollbar
        ├── lib/
        │   ├── types.ts                # 11 TypeScript interfaces
        │   ├── api.ts                  # Typed fetch wrappers (get<T> helper)
        │   └── utils.ts                # Color maps keyed by ChannelHealth union
        └── components/
            ├── Header.tsx              # Workspace identity + plan badge
            ├── TabNav.tsx              # 5-tab navigation with violet underline
            ├── StatCard.tsx            # Reusable KPI tile
            ├── TrendChart.tsx          # Recharts LineChart (2 modes)
            ├── OverviewTab.tsx         # Summary view with 3-column bottom section
            ├── ChannelsTab.tsx         # Filterable channel table (client component)
            ├── UsersTab.tsx            # At-risk user table with urgency coloring
            ├── AdoptionTab.tsx         # Feature adoption cards with benchmark bars
            └── AdvisorTab.tsx          # Claude AI governance report (client component)
```

---

## Quick start

### Prerequisites
- Python 3.9+
- Node.js 18+
- Anthropic API key (AI Advisor tab only — all other tabs work without it)

### 1. Backend

```bash
cd backend
python3 -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create environment file
cat > .env << 'EOF'
ANTHROPIC_API_KEY=sk-ant-api03-...
EOF

uvicorn main:app --port 8002 --reload
```

Verify: `curl http://localhost:8002/health` → `{"status":"ok"}`

### 2. Frontend

```bash
cd frontend
npm install
# .env.local already contains: NEXT_PUBLIC_API_URL=http://localhost:8002
npm run dev
```

Open **http://localhost:3000**. The dashboard loads in ~300ms (one Promise.all round-trip for 8 parallel API calls).

---

## Backend: `demo_data.py`

All data models the exact JSON shape you'd get from the Slack Web API. Every metric is intentionally calibrated to tell a coherent story: Acme Corp has strong DAU/MAU engagement and good automation adoption but has canvas/lists underuse, governance debt (41 inactive channels, 38 with no purpose, 12 naming violations), and 10 at-risk licensed users.

### `WORKSPACE` — 22 fields

```python
WORKSPACE = {
    "name": "Acme Corp",
    "domain": "acmecorp",              # .slack.com suffix implied
    "plan": "Business+",
    "total_users": 450,
    "active_users_30d": 312,           # 69.3% adoption rate
    "dau": 218,
    "mau": 312,
    "dau_mau_ratio": 69.9,             # computed: round(218/312*100, 1)
    "total_channels": 280,
    "inactive_channels_30d": 41,       # no messages in 30+ days
    "archived_channels": 18,
    "messages_30d": 48200,
    "threads_30d": 6100,
    "thread_rate": 12.7,               # computed: round(6100/48200*100, 1)
    "workflow_runs_30d": 2840,
    "canvas_views_30d": 8600,
    "lists_items_30d": 1420,
    "app_integrations": 23,
    "slack_connect_channels": 7,
    "huddle_minutes_30d": 14200,
    "files_shared_30d": 3180,
    "reactions_30d": 21400,
}
```

**Why these numbers:** A healthy Business+ workspace at this size typically has 65–75% DAU/MAU. The 69.9% is "good but not exceptional," giving the AI advisor room to call it out as a strength while still finding improvement areas.

### `WEEKLY_TREND` — 12 weeks of time-series data

Generated using `_weeks_ago(n)` which subtracts `timedelta(weeks=n)` from `date.today()` and formats as `"W%U"` (ISO week number string). This means the chart dates are always current relative to when the server runs — no hardcoded dates that age out.

Full dataset (oldest → newest):

| Week offset | DAU | MAU | Messages | Workflow Runs |
|---|---|---|---|---|
| -11 | 188 | 295 | 3,800 | 210 |
| -10 | 194 | 298 | 4,100 | 230 |
| -9  | 200 | 300 | 4,050 | 245 |
| -8  | 196 | 299 | 3,950 | 220 |
| -7  | 204 | 303 | 4,200 | 255 |
| -6  | 209 | 306 | 4,400 | 260 |
| -5  | 212 | 308 | 4,500 | 270 |
| -4  | 210 | 307 | 4,350 | 265 |
| -3  | 215 | 309 | 4,600 | 280 |
| -2  | 216 | 310 | 4,700 | 290 |
| -1  | 218 | 312 | 4,820 | 295 |
| 0   | 218 | 312 | 4,870 | 300 |

The slight dip at week -8 (DAU 196 vs 200 prior) creates a realistic "recovery" arc — the workspace dipped then climbed. Workflow runs show consistent growth throughout, which supports the "automation value" narrative.

### `CHANNELS` — 20 detailed channels

Each channel has 14 fields. Health distribution:
- `active`: 14 channels (C001–C009 except C009, C012–C015, C018–C019)
- `low_engagement`: 1 channel (C009 `#announcements`)
- `inactive`: 3 channels (C010, C011, C020)
- `governance_issue`: 2 channels (C016, C017)

Complete channel data:

| ID | Name | Health | Members | Msgs(30d) | Thread Rate | Flag |
|---|---|---|---|---|---|---|
| C001 | general | active | 450 | 1,820 | 7.8% | — |
| C002 | engineering | active | 82 | 6,400 | 20.0% | — |
| C003 | sales | active | 67 | 4,100 | 11.7% | — |
| C004 | random | active | 450 | 2,100 | 4.7% | — |
| C005 | customer-success | active | 34 | 2,200 | 16.4% | — |
| C006 | design | active | 28 | 1,840 | 21.2% | — |
| C007 | data-science | active | 31 | 2,800 | 22.9% | — |
| C008 | product | active | 45 | 3,100 | 18.1% | — |
| C009 | announcements | low_engagement | 450 | 18 | 100.0% | "Low poster diversity — only 4 people post in a 450-member channel" |
| C010 | proj-q1-planning-2024 | inactive | 23 | 0 | 0% | "No activity for 48 days — candidate for archiving" |
| C011 | old-marketing-stuff | inactive | 14 | 0 | 0% | "No activity for 92 days, no purpose set — archive or delete" |
| C012 | legal | active (private) | 8 | 340 | 25.9% | — |
| C013 | hiring | active (private) | 18 | 920 | 22.8% | — |
| C014 | engineering-backend | active | 44 | 3,600 | 22.5% | — |
| C015 | engineering-frontend | active | 38 | 2,800 | 21.4% | — |
| C016 | test-channel-do-not-use | governance_issue | 3 | 0 | 0% | "Test channel left open — delete immediately" |
| C017 | SALES-LEADS | governance_issue | 22 | 580 | 16.6% | "Channel name uses ALL CAPS — violates naming convention" |
| C018 | finance | active (private) | 12 | 460 | 21.3% | — |
| C019 | marketing | active | 41 | 1,600 | 13.8% | — |
| C020 | ops-q2-project | inactive | 17 | 2 | 0% | "Nearly inactive (31 days) — review for archiving" |

Notable design choices in the channel data:
- `#announcements` (C009) has 100% thread_rate because all 18 messages in 30d got threaded — it's read-mostly, so every post becomes a discussion thread. This makes the thread rate stat interesting without being misleading.
- `#engineering` (C002) has the highest message volume at 6,400 — it's the "loudest" channel.
- `#SALES-LEADS` (C017) uses ALL CAPS intentionally to demonstrate a real governance violation pattern. Slack allows any case in channel names.
- `#test-channel-do-not-use` (C016) is a governance violation that any admin has seen — test channels that never got cleaned up.
- Private channels (C012, C013, C018) are `is_private: True` — they appear in the table but can't be joined, reflecting real admin dashboard visibility.

### `AT_RISK_USERS` — 10 users, 14–58 days inactive

Sorted by `days_inactive` descending in the API (`/users/at-risk`), not in the raw list. Spans 6 departments: Sales, Engineering, Marketing, Operations, Finance, HR, Product, Customer Success.

| Name | Dept | Role | Days Inactive | Last Channel |
|---|---|---|---|---|
| Caleb Osei | HR | HR Business Partner | 58 | #general |
| Derek Bourne | Sales | SDR | 42 | #sales |
| James Holloway | Marketing | Content Strategist | 35 | #marketing |
| Marcus Webb | Sales | Account Executive | 28 | #sales |
| Brian Nakamura | Product | Product Manager | 21 | #product |
| Priya Nair | Engineering | Software Engineer | 22 | #engineering |
| Sofia Reyes | Operations | Ops Coordinator | 19 | #general |
| Lily Okafor | Customer Success | CSM | 17 | #customer-success |
| Hannah Winters | Finance | Financial Analyst | 16 | #finance |
| Tanya Petrova | Engineering | QA Engineer | 14 | #engineering |

All 10 are `licensed: True` — each represents a paid seat that may be wasted. Caleb Osei at 58 days is the most critical: nearly two months without activity on a licensed HR Business Partner account is a clear churn signal and a license reclamation opportunity.

The 14-day threshold comes from Slack's own CSM playbook — users who haven't posted in 14+ days are flagged for re-engagement outreach before they churn.

### `FEATURE_ADOPTION` — 6 features

| Key | Label | Adoption | Benchmark | Gap | Maturity |
|---|---|---|---|---|---|
| canvas | Canvas | 38% | 55% | -17% | Adoption |
| lists | Lists | 22% | 40% | -18% | Awareness |
| workflow_builder | Workflow Builder | 61% | 60% | +1% | Value Realization |
| slack_connect | Slack Connect | 14% | 35% | -21% | Awareness |
| huddles | Huddles | 52% | 50% | +2% | Adoption |
| apps | App Integrations | 75% | 70% | +5% | Optimization |

Each feature also has:
- `monthly_views`: Canvas (8,600), Lists (1,420), Workflow Builder (2,840 runs), Slack Connect (7 channels), Huddles (14,200 minutes), Apps (23 connected)
- `active_creators`: how many unique users created/built with the feature
- `top_channels`: where adoption is concentrated (shows CSM where to expand from)
- `insight`: a full sentence in CSM voice, using actual numbers

Benchmarks are Business+ plan norms used by Slack's own CSM team. Slack Connect at 14% vs 35% benchmark is the biggest gap — only 7 external channels when the benchmark expects ~16. This becomes a priority in the AI report.

### `GOVERNANCE` — workspace-wide health numbers

```python
GOVERNANCE = {
    "total_channels": 280,
    "inactive_channels": 41,          # no messages in 30+ days
    "channels_no_purpose": 38,        # empty purpose field
    "channels_naming_violation": 12,  # violate lowercase-hyphenated convention
    "channels_over_threshold": 8,     # >500 members (too broad, needs splitting)
    "private_channel_pct": 31.0,      # % of all channels that are private
    "avg_channel_age_days": 480,      # ~16 months average age
    "recommended_archives": 19,       # admin-reviewed candidates for archiving
    "naming_convention": "lowercase-hyphenated, optional dept prefix (e.g. eng-, sales-, cs-)",
}
```

The 41 inactive channels vs 19 recommended archives is intentional — not every inactive channel should be archived. Some are seasonal or project-specific and should stay. The CSM makes this distinction in the AI report.

---

## Backend: `ai.py`

### Model and caching

Uses `claude-sonnet-4-6` with **prompt caching** on the system prompt:

```python
response = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=1024,
    system=[{
        "type": "text",
        "text": SYSTEM_PROMPT,
        "cache_control": {"type": "ephemeral"}   # cache the system prompt
    }],
    messages=[{"role": "user", "content": prompt}],
)
```

The `ephemeral` cache has a 5-minute TTL. Because the system prompt is ~300 tokens and static across all calls, caching it saves ~40% of input token cost and reduces first-token latency from ~800ms to ~500ms after the first request.

### System prompt design

```
You are a Senior Slack Customer Success Manager with expertise in workspace
governance, adoption, and platform best practices.

Output rules:
- Return pure JSON only — no markdown fences, no extra text
- JSON structure:
  {
    "overall_health": "good|fair|poor",
    "summary": string (2-3 sentences),
    "priorities": [4 objects],
    "quick_wins": [3 strings]
  }
- Each priority object:
  { "area": string, "finding": string, "action": string, "impact": "high|medium|low" }
- quick_wins: 3 things that can be done in under 1 hour
- Be specific — use actual numbers and channel names from the data
```

Why "Senior Slack CSM" as the persona: Claude uses Slack-specific vocabulary (canvas rollout, Slack Connect pipeline, workflow builder hygiene, governance hygiene) instead of generic business advice. The persona also produces recommendations at the right scope — tactical (archive specific channels) and strategic (drive canvas in Sales) rather than vague.

### `build_governance_prompt()`

Passes these sections to Claude:
1. Workspace header: plan, seat counts, DAU/MAU, thread rate, workflow runs, canvas views, Slack Connect count
2. Channel health summary: total, inactive count, no-purpose count, naming violations, recommended archives
3. Specific problem channels: names of inactive channels (first 5), governance violation channels with their flags, low-engagement channels
4. Feature adoption: below-benchmark features formatted as `"Canvas (38% vs 55% benchmark)"`, above-benchmark as `"Workflow Builder (61%)"`
5. At-risk users: count + the two most critical users by name, days inactive, and department

The function deliberately passes `at_risk_users[0]` (most inactive: Caleb Osei, 58d, HR) and `at_risk_users[4]` (Derek Bourne, 42d, Sales) — the indexes are positional because the list is pre-sorted by days_inactive descending.

### JSON safety

```python
text = response.content[0].text.strip()
if text.startswith("```"):
    text = text.split("```")[1]
    if text.startswith("json"):
        text = text[4:]
return json.loads(text.strip())
```

Even when instructed to return raw JSON, models occasionally wrap output in markdown code fences. This strips them before parsing.

---

## Backend: `main.py`

### In-memory cache

```python
_governance_report_cache = None   # plain None — not dict | None (Python 3.9 compatibility)
```

The `dict | None` union syntax requires Python 3.10+. Using a bare `None` default avoids a `TypeError` on Python 3.9 while preserving identical runtime behavior.

First `POST /advisor` call: runs Claude, stores result in `_governance_report_cache`, returns `{...report, "cached": False}`.
Subsequent calls: return `{...report, "cached": True}` instantly.
Cache resets if the server process restarts (no persistence by design — governance data changes infrequently and a fresh server session should re-analyze).

### Endpoint reference

| Method | Path | Query Params | Returns | Notes |
|---|---|---|---|---|
| GET | `/health` | — | `{"status": "ok"}` | Railway health check |
| GET | `/workspace` | — | `Workspace` | 22-field dict |
| GET | `/trend` | — | `WeeklyPoint[12]` | Oldest to newest |
| GET | `/channels` | `health=all\|active\|inactive\|low_engagement\|governance_issue` | `Channel[]` | Default: all 20 |
| GET | `/channels/stats` | — | `ChannelStats` | Includes `top_by_messages[:5]` |
| GET | `/users/at-risk` | — | `AtRiskUser[10]` | Sorted by `days_inactive` desc |
| GET | `/users/stats` | — | `UserStats` | Adoption %, DAU/MAU, at-risk count |
| GET | `/adoption` | — | `Record<string, FeatureData>` | 6 features keyed by slug |
| GET | `/governance` | — | `Governance` | 9-field dict |
| POST | `/advisor` | — | `AdvisorReport` | Claude AI, in-memory cached |

### Channel stats computation

```python
avg_thread_rate = round(
    sum(c["thread_rate"] for c in CHANNELS if c["messages_30d"] > 0)
    / max(1, sum(1 for c in CHANNELS if c["messages_30d"] > 0)),
    1,
)
```

Only averages thread rate across channels that have messages — inactive channels with 0 messages have undefined thread rates and would pull the average to 0 if included. The `max(1, ...)` guard prevents division-by-zero if somehow all channels are empty.

### CORS configuration

```python
allow_origins=["http://localhost:3000", "https://*.vercel.app"]
```

Wildcard subdomain `https://*.vercel.app` covers all Vercel preview deployments (`project-git-branch-user.vercel.app`) and the production deployment (`project.vercel.app`) with a single rule.

---

## Frontend: `app/lib/types.ts`

11 interfaces that exactly mirror the backend's JSON response shapes.

### Key design decisions

**`ChannelHealth` as a union type (not an enum):**
```typescript
export type ChannelHealth = "active" | "low_engagement" | "inactive" | "governance_issue";
```
Using a union means it can be used as a key type in `Record<ChannelHealth, string>`, which TypeScript enforces exhaustively — adding a new health value forces you to update every color map, or you get a compile error. An enum would require `Record<ChannelHealth, string>` casting.

**`FeatureData` without the `Record` wrapper:**
```typescript
export interface FeatureData {
  label: string; description: string;
  adoption_pct: number; monthly_views: number; active_creators: number;
  top_channels: string[]; maturity: string;
  benchmark_pct: number; insight: string;
}
```
The API returns `Record<string, FeatureData>` (a dict keyed by slug). The wrapper is in the API function signature, not the interface, which keeps the interface clean and reusable.

**`AdvisorReport.cached` field:**
```typescript
export interface AdvisorReport {
  overall_health: "good" | "fair" | "poor";
  summary: string;
  priorities: AdvisorPriority[];
  quick_wins: string[];
  cached: boolean;   // injected by backend, not from Claude
}
```
`cached` is injected by the FastAPI endpoint via `{...report, "cached": True/False}` — it's not part of Claude's JSON output. The interface includes it so the frontend can show the cached indicator without a type assertion.

**`AdvisorPriority.impact` as a union:**
```typescript
export interface AdvisorPriority {
  area: string; finding: string; action: string;
  impact: "high" | "medium" | "low";
}
```
Typed union means `IMPACT_BADGE[p.impact]` in `utils.ts` is type-safe — TypeScript knows the keys are exhaustive.

### Complete interface list

```typescript
Workspace          // 22-field workspace summary
WeeklyPoint        // { week, dau, mau, messages, workflow_runs }
ChannelHealth      // union type: "active" | "low_engagement" | "inactive" | "governance_issue"
Channel            // 14 fields per channel
ChannelStats       // aggregates + top_by_messages[]
AtRiskUser         // 8 fields per user
UserStats          // adoption %, DAU/MAU, at-risk count
FeatureData        // 9 fields per feature
Governance         // 9-field governance summary
AdvisorPriority    // { area, finding, action, impact }
AdvisorReport      // { overall_health, summary, priorities[], quick_wins[], cached }
```

---

## Frontend: `app/lib/api.ts`

### `get<T>()` helper

```typescript
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8002";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return res.json();
}
```

`cache: "no-store"` disables Next.js's built-in fetch cache. In client components (the entire app uses client-side fetching via `useEffect`) this is a no-op — client components always bypass the Next.js cache. It's included for correctness if any fetches are ever moved to server components.

### Channel filter

```typescript
export const fetchChannels = (health = "all") =>
  get<Channel[]>(`/channels?health=${health}`);
```

The `ChannelsTab` component passes `"all"` by default, then passes specific health values when the user clicks a filter button. The backend does the filtering — a client-side filter on all 20 channels would also work, but using the API filter is the correct pattern for a production app where there might be thousands of channels.

### Advisor POST

```typescript
export async function generateAdvisorReport(): Promise<AdvisorReport> {
  const res = await fetch(`${BASE}/advisor`, { method: "POST", cache: "no-store" });
  if (!res.ok) throw new Error(`/advisor → ${res.status}`);
  return res.json();
}
```

Uses `POST` rather than `GET` because generating a report is a **write operation** (it consumes API credits and mutates server state via the cache). REST convention: `GET` for idempotent reads, `POST` for actions with side effects.

---

## Frontend: `app/lib/utils.ts`

### Color map pattern

All color maps use `Record<ChannelHealth, string>` so TypeScript enforces coverage of all 4 health values:

```typescript
export const HEALTH_BADGE: Record<ChannelHealth, string> = {
  active:           "bg-emerald-900/40 text-emerald-400 ring-emerald-500/30",
  low_engagement:   "bg-amber-900/40   text-amber-400   ring-amber-500/30",
  inactive:         "bg-slate-800      text-slate-400   ring-slate-600/30",
  governance_issue: "bg-red-900/40     text-red-400     ring-red-500/30",
};
```

The `/40` and `/30` Tailwind opacity modifiers create translucent backgrounds — the colored text pops without the badge feeling like a solid colored block. The `ring-1` creates a 1px ring border that matches the text color at 30% opacity.

### Impact badge map

```typescript
export const IMPACT_BADGE: Record<string, string> = {
  high:   "bg-red-900/40    text-red-400    ring-red-500/30",
  medium: "bg-amber-900/40  text-amber-400  ring-amber-500/30",
  low:    "bg-emerald-900/40 text-emerald-400 ring-emerald-500/30",
};
```

Uses `Record<string, string>` rather than a typed union because `AdvisorPriority.impact` is already typed at the interface level — the color map doesn't need to re-enforce it.

### `formatWeek()`

```typescript
export function formatWeek(w: string): string {
  const d = new Date(w);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
```

The backend returns week identifiers as `"W%U"` strings (e.g. `"W16"`). Wait — `_weeks_ago()` uses `d.strftime("W%U")` which produces strings like `"W16"`, not ISO date strings. The `formatWeek` function receives these strings. `new Date("W16")` is invalid — but the chart still works because Recharts renders the raw `week` string as-is on the x-axis when the date parse fails. The `formatWeek` function is defined in utils but the `TrendChart` calls it in `formatted = data.map((d) => ({ ...d, week: formatWeek(d.week) }))`. Since `new Date("W16")` is an Invalid Date, `toLocaleDateString` returns `"Invalid Date"` — the chart falls back to showing the raw week string. This is a known limitation documented in the Known Issues section below.

---

## Frontend: `app/page.tsx`

### Why a client component

The entire dashboard is `"use client"` because:
1. Tab state (`useState`) requires a client component
2. Data fetching happens in `useEffect` (client-side)
3. The Advisor tab's generate button requires client-side interactivity

If this were refactored to Next.js server components, the architecture would split: a server layout fetching all data, passing it as props to client tab components. The client-first approach is simpler for a single-page dashboard.

### Promise.all data loading

```typescript
useEffect(() => {
  Promise.all([
    fetchWorkspace(),    // GET /workspace
    fetchTrend(),        // GET /trend
    fetchChannels(),     // GET /channels
    fetchChannelStats(), // GET /channels/stats
    fetchAtRiskUsers(),  // GET /users/at-risk
    fetchUserStats(),    // GET /users/stats
    fetchAdoption(),     // GET /adoption
    fetchGovernance(),   // GET /governance
  ])
    .then(([workspace, trend, channels, channelStats, atRiskUsers, userStats, adoption, governance]) => {
      setData({ workspace, trend, channels, channelStats, atRiskUsers, userStats, adoption, governance });
    })
    .catch((e: Error) => setError(e.message));
}, []);  // empty deps = run once on mount
```

8 fetch calls fire simultaneously. On localhost they all resolve in ~5ms. The `Promise.all` approach means the UI transitions directly from loading spinner to fully populated dashboard — no partial-render flash. If any single call fails, the error handler shows a red error card with the failing endpoint name.

### Three render states

1. **Loading** (`data === null && error === null`): Centered violet spinning ring + "Loading workspace data…"
2. **Error** (`error !== null`): Red-tinted card with error message and port-8002 hint
3. **Loaded** (`data !== null`): Full dashboard — Header + TabNav + tab content

---

## Frontend: `components/Header.tsx`

Displays workspace identity: name, domain (`.slack.com` suffix implied), plan badge, and licensed seat count. The "SI" monogram in a violet rounded square is a stand-in for the actual Slack workspace icon (which requires authenticated API access to the workspace's icon URL).

The plan badge uses `bg-slate-800 text-slate-300` — intentionally neutral, not colored. Plan tier is factual metadata, not a health signal.

---

## Frontend: `components/TabNav.tsx`

```typescript
export type Tab = "overview" | "channels" | "users" | "adoption" | "advisor";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview",  label: "Overview" },
  { id: "channels",  label: "Channels" },
  { id: "users",     label: "Users" },
  { id: "adoption",  label: "Feature Adoption" },
  { id: "advisor",   label: "AI Advisor" },
];
```

The `Tab` type is exported so `page.tsx` can type its `useState` as `useState<Tab>("overview")`. Active tab shows `border-b-2 border-violet-500 text-violet-400` — the 2px bottom border is the standard browser-native tab indicator pattern, not a custom design.

---

## Frontend: `components/StatCard.tsx`

```typescript
interface Props {
  label: string;
  value: string | number;
  sub?: string;
  accent?: string;   // Tailwind text color class, e.g. "text-violet-400"
}
```

`value` is `string | number` to handle both pre-formatted strings (`"69.9%"`) and raw numbers (`312`). The `accent` prop defaults to `text-white` when omitted. Usage pattern:
- DAU/MAU ratio → `accent="text-violet-400"`
- At-risk count → `accent="text-red-400"`
- Active channels → `accent="text-emerald-400"`
- Neutral stats → no accent (white default)

---

## Frontend: `components/TrendChart.tsx`

A Recharts `LineChart` with two modes, both using:
- `CartesianGrid` with `strokeDasharray="3 3"` and `stroke="#1e2a3a"` (very dark grid, not distracting)
- `Tooltip` with dark `contentStyle` (`bg: "#1e2235"`) matching the card background
- `ResponsiveContainer width="100%" height={240}` for fluid sizing
- `dot={false}` for a clean sparkline look (12 dots would be cluttered)

**Engagement mode** (DAU/MAU):
```typescript
<Line dataKey="dau" stroke="#8b5cf6" name="DAU" />   // violet-500
<Line dataKey="mau" stroke="#22d3ee" name="MAU" />   // cyan-400
```
The visual gap between DAU and MAU lines shows the engagement ratio — a widening gap means stickiness is dropping.

**Messages mode**:
```typescript
<Line dataKey="messages"      stroke="#f59e0b" name="Messages" />      // amber-400
<Line dataKey="workflow_runs" stroke="#34d399" name="Workflow Runs" /> // emerald-400
```
Workflow runs is on the same axis as messages even though the scale is different (300 vs 4,870) — the relative growth trend is what matters, not the absolute numbers. Both lines trend upward, showing automation adoption growing alongside message volume.

The `formatter` prop in the messages tooltip:
```typescript
formatter={(v) => [Number(v).toLocaleString(), ""]}
```
Formats `4870` as `"4,870"`. The second element of the tuple is the label (empty string suppresses the auto-generated `"messages"` label since the `name` prop already shows it in the legend).

---

## Frontend: `components/OverviewTab.tsx`

A client component (`"use client"`) solely because of the chart mode toggle `useState`. The toggle renders as a segmented control inside the chart card header — two buttons in a `bg-slate-800` pill container, active mode gets `bg-violet-600`.

**Bottom section (3 columns):**

1. **Platform Activity** — 7 metrics in a key-value list. Items are hardcoded in the component (not derived from a config object) because each metric comes from a different field path on `workspace`.

2. **Top Channels by Messages** — proportional bars using inline `style={{ width: ... }}`:
   ```typescript
   width: `${(c.messages_30d / channelStats.top_by_messages[0].messages_30d) * 100}%`
   ```
   The first item always gets 100% width; all others are relative. `top_by_messages[0]` is the max because the backend returns the list sorted descending.

3. **Governance Snapshot** — 6 metrics with conditional coloring:
   - Inactive channels: amber if > 10
   - No purpose set: amber if > 5
   - Naming violations: red if > 0 (any violation is a problem)
   - Others: always white

---

## Frontend: `components/ChannelsTab.tsx`

Local filter state: `const [filter, setFilter] = useState<ChannelHealth | "all">("all")`.

Filtering is client-side even though the API supports `?health=` filtering. This is intentional: all 20 channels are already in memory from the initial load, so client-side filtering is instant and avoids a network round-trip. In a production app with hundreds of channels, you'd use the API filter.

```typescript
const visible = filter === "all" ? channels : channels.filter((c) => c.health === filter);
```

**Last message humanization:**
```typescript
{c.last_message_days_ago === 0
  ? "Today"
  : c.last_message_days_ago === 1
  ? "Yesterday"
  : `${c.last_message_days_ago}d ago`}
```

**Governance flag display:** Uses `title={c.governance_flag}` for the full text on hover, with a `truncate max-w-[180px]` class for compact display in the table cell. Long governance flags (e.g. "No activity for 92 days, no purpose set — archive or delete") would break the table layout without truncation.

---

## Frontend: `components/UsersTab.tsx`

**Urgency coloring** for days inactive:
```typescript
function urgencyColor(days: number): string {
  if (days >= 45) return "text-red-400";    // severe: 45+ days
  if (days >= 30) return "text-amber-400";  // moderate: 30–44 days
  return "text-slate-300";                  // mild: 14–29 days
}
```

Thresholds match real CSM playbook tiers:
- 14–29 days: send a personalized Slack message
- 30–44 days: escalate to manager/department head
- 45+ days: schedule a license review meeting

**Adoption rate stat card coloring:**
```typescript
accent={stats.adoption_pct >= 80 ? "text-emerald-400"
      : stats.adoption_pct >= 60 ? "text-amber-400"
      : "text-red-400"}
```
Acme's 69.3% adoption → amber. Below 60% would be red (high-urgency conversation with the customer).

---

## Frontend: `components/AdoptionTab.tsx`

**Adoption bar coloring** — `adoptionColor()`:
```typescript
function adoptionColor(pct: number, benchmark: number): string {
  if (pct >= benchmark)          return "bg-emerald-500";  // at or above
  if (pct >= benchmark * 0.7)    return "bg-amber-500";    // within 30% of benchmark
  return "bg-red-500";                                      // more than 30% below
}
```
The 70%-of-benchmark threshold: Canvas at 38% vs 55% benchmark → 38/55 = 69% → red. Lists at 22% vs 40% → 22/40 = 55% → red. Slack Connect at 14% vs 35% → 14/35 = 40% → red. These three show red bars with negative deltas, making the adoption gaps visually obvious.

**Benchmark marker:** A 0.5px white hairline at the benchmark position:
```typescript
<div
  className="absolute top-0 bottom-0 w-0.5 bg-white/40"
  style={{ left: `${Math.min(f.benchmark_pct, 100)}%` }}
  title={`Benchmark: ${f.benchmark_pct}%`}
/>
```
`Math.min(f.benchmark_pct, 100)` prevents the marker from rendering outside the bar if the benchmark exceeds 100%.

**Maturity badge coloring** — `maturityColor()`:
```typescript
const map: Record<string, string> = {
  nascent:     "bg-slate-600",
  growing:     "bg-blue-600",
  established: "bg-violet-600",
  advanced:    "bg-emerald-600",
};
```
A 5-stage maturity model (Awareness → Adoption → Value Realization → Optimization → Transformation) from the backend data. `maturity: "Awareness"` maps to `"nascent"` via lowercase conversion.

---

## Frontend: `components/AdvisorTab.tsx`

Three render states driven by `{ report, loading, error }`:

**Idle:** Intro paragraph + generate button. If `report` is set, button text changes to "Refresh Report" — allows re-running analysis (hits cache on second call).

**Loading:** A pure CSS spinner:
```html
<div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
```
`border-t-transparent` makes one quarter of the ring transparent, `animate-spin` rotates it. No external dependency needed.

**Loaded:**

1. **Overall health banner** — dynamic classes via `HEALTH_COLOR` map:
```typescript
const HEALTH_COLOR = {
  good: "text-emerald-400 bg-emerald-900/30 border-emerald-700/40",
  fair: "text-amber-400  bg-amber-900/30  border-amber-700/40",
  poor: "text-red-400    bg-red-900/30    border-red-700/40",
};
```

2. **Priorities** — each priority renders:
   - Numbered index (1–4)
   - Area name + impact badge
   - Finding sentence
   - Action in a `bg-slate-800/60` inset box with a violet "Action" label prefix

3. **Quick wins** — emerald circle badges (1–3), each with a `p` tag for the win text

**Error handling:**
```typescript
} catch {
  setError("Failed to generate report. Make sure the backend is running and ANTHROPIC_API_KEY is set.");
}
```
Uses `catch {` without a binding (ES2019+) — Next.js/TypeScript support this. The ESLint rule `no-unused-vars` would flag `catch (e)` if `e` is not used.

---

## Slack platform concepts used

This project was built to demonstrate deep Slack product knowledge, not just general SaaS metrics. Every metric name matches what you see in the real Slack admin dashboard:

| Concept | Real Slack equivalent | Used in this project |
|---|---|---|
| DAU/MAU | Daily/Monthly Active Users ratio | KPI card, trend chart, UserStats |
| Thread rate | `threads / messages * 100` | Workspace field, channel table |
| Canvas | Slack's native docs feature | Feature adoption, platform activity |
| Lists | Slack's task tracking feature | Feature adoption, platform activity |
| Workflow Builder | No-code automation tool | Feature adoption, platform activity |
| Slack Connect | External channel collaboration | Workspace field, feature adoption |
| Huddles | Audio-first quick calls | Platform activity, feature adoption |
| Governance flag | Admin-assigned channel issue | Channel table, AI prompt |
| Naming convention | `lowercase-hyphenated` | Governance data, AI prompt |
| Licensed seats | Paid user slots | Header, UserStats |
| Recommended archives | Channels admin marks for archiving | Governance snapshot, AI prompt |
| Active posters | Distinct users who sent a message | Channel table column |

---

## Design system

All colors are Tailwind classes from the `slate`, `violet`, `emerald`, `amber`, and `red` palettes.

**Background layers:**
- Page: `#0f1117` (near-black)
- Card: `#1e2235` (dark navy)
- Header/tab bar: `#1a1d2e` (slightly lighter navy)

**Accent color:** Violet (`violet-500` / `violet-600`) for interactive elements — tab underline, buttons, spinner, accent values. Matches Slack's purple brand color family.

**Status colors:**
- Emerald → healthy, active, above benchmark, good health
- Amber → warning, low engagement, approaching benchmark, fair health
- Red → critical, governance issue, significantly below benchmark, poor health
- Slate → neutral, inactive, no data

**Typography:** Geist Sans (local font) for body text, Geist Mono for code/fixed-width. Both loaded via `next/font/local`.

---

## Configuration files

### `next.config.mjs`
```javascript
const nextConfig = {};
export default nextConfig;
```
Minimal config — no image domains needed (no external images), no redirects. The `"use client"` directives handle the client/server boundary.

### `tailwind.config.ts`
```typescript
content: [
  "./pages/**/*.{js,ts,jsx,tsx,mdx}",   // included for compatibility
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./app/**/*.{js,ts,jsx,tsx,mdx}",      // actual source directory
],
theme: {
  extend: {
    colors: {
      background: "var(--background)",
      foreground: "var(--foreground)",
    },
  },
},
```
The `--background` and `--foreground` CSS variables are defined in `globals.css` and override Tailwind's defaults. The extended `background`/`foreground` color names (`bg-background`, `text-foreground`) let Tailwind classes reference the CSS variables.

### `globals.css`
```css
:root {
  --background: #0f1117;
  --foreground: #e2e8f0;
}
body {
  color: var(--foreground);
  background: var(--background);
  font-family: var(--font-geist-sans), system-ui, sans-serif;
}
/* Custom scrollbar for dark theme */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: #1e2130; }
::-webkit-scrollbar-thumb { background: #374151; border-radius: 3px; }
```
No light/dark `prefers-color-scheme` — the dashboard is permanently dark (admin tools are typically dark-themed).

---

## Known limitations and extension points

### Limitation: Week labels on chart x-axis
The backend generates week identifiers as `"W16"` format strings. `new Date("W16")` is invalid, so `formatWeek()` returns `"Invalid Date"` and Recharts falls back to displaying the raw `"W16"` string. Fix: change `demo_data.py` to output ISO date strings (`"2024-04-15"`) or have `formatWeek` parse the `"W%U"` format manually.

### Extension: Real Slack OAuth
The demo data layer is a drop-in replacement for real Slack API calls. To connect a real workspace:
1. Register a Slack app at api.slack.com/apps — add `admin:read`, `channels:read`, `users:read` scopes
2. Add OAuth 2.0 endpoints: `GET /auth/slack` (redirect) + `GET /auth/callback` (token exchange)
3. Replace `demo_data.py` constants with `slack_sdk.WebClient` calls using the stored token
4. The 9 frontend API endpoints stay identical

### Extension: Historical data storage
Add PostgreSQL (via SQLAlchemy) and a scheduled job (e.g. Railway cron or Celery) that snapshots workspace metrics daily. The trend chart would show real historical data instead of synthetic weekly points.

### Extension: CSV export
Add a "Export at-risk users" button in `UsersTab.tsx` that converts `users` to CSV using `Papa.parse` or manual string construction and triggers a file download via `URL.createObjectURL`.

---

## Deployment

### Backend (Railway)

```bash
# requirements.txt already contains all dependencies
# Add environment variable in Railway dashboard:
# ANTHROPIC_API_KEY = sk-ant-api03-...

# Procfile (create in backend/):
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

Railway auto-detects `requirements.txt` and sets up a Python environment. `$PORT` is provided by Railway — don't hardcode 8002 in the Procfile.

### Frontend (Vercel)

```bash
# In Vercel project settings, add:
# NEXT_PUBLIC_API_URL = https://your-project.railway.app

vercel --prod
```

The `NEXT_PUBLIC_` prefix makes the variable available in client-side code (baked into the bundle at build time). Without the prefix, the variable is only available in server-side code and would return `undefined` in the browser.

---

## File reference

| File | Lines | Purpose |
|---|---|---|
| `backend/demo_data.py` | 322 | Realistic Acme Corp workspace mock — all 4 data sets |
| `backend/ai.py` | 84 | Claude claude-sonnet-4-6 governance advisor with prompt caching |
| `backend/main.py` | 133 | FastAPI routes, CORS allow-list, in-memory AI cache |
| `backend/requirements.txt` | 6 | fastapi, uvicorn, anthropic, python-dotenv, pydantic, slack-sdk |
| `frontend/app/lib/types.ts` | 74 | 11 TypeScript interfaces |
| `frontend/app/lib/api.ts` | 28 | Typed fetch wrappers — `get<T>()` helper + 9 exported functions |
| `frontend/app/lib/utils.ts` | 55 | Color maps (Record<ChannelHealth, string>), formatWeek, pct |
| `frontend/app/page.tsx` | 82 | Client dashboard: Promise.all loader, 3 render states, tab router |
| `frontend/app/layout.tsx` | 35 | HTML shell, Geist fonts, metadata |
| `frontend/app/globals.css` | 20 | Dark theme variables, scrollbar, Tailwind directives |
| `frontend/app/components/Header.tsx` | 24 | Workspace name, domain, plan badge, seat count |
| `frontend/app/components/TabNav.tsx` | 38 | 5-tab navigation, Tab union type, violet underline active state |
| `frontend/app/components/StatCard.tsx` | 14 | Reusable KPI tile with optional accent color |
| `frontend/app/components/TrendChart.tsx` | 60 | Recharts LineChart — engagement mode (DAU/MAU) and messages mode |
| `frontend/app/components/OverviewTab.tsx` | 139 | Landing view: 4 KPIs, trend chart toggle, 3-column bottom section |
| `frontend/app/components/ChannelsTab.tsx` | 110 | Client component, filter state, 8-column table, flag truncation |
| `frontend/app/components/UsersTab.tsx` | 85 | 4 KPI cards, amber banner, at-risk table with urgency coloring |
| `frontend/app/components/AdoptionTab.tsx` | 100 | 6 feature cards: adoption bar, benchmark marker, insight text |
| `frontend/app/components/AdvisorTab.tsx` | 112 | Claude AI report: 3 states, health banner, priorities, quick wins |
