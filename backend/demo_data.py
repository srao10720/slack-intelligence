"""
Realistic demo Slack workspace: Acme Corp, 450 users, 280 channels.
All metrics mirror real Slack Web API response shapes.
"""

from datetime import date, timedelta

# ── Workspace overview ────────────────────────────────────────────────────────

WORKSPACE = {
    "name": "Acme Corp",
    "domain": "acmecorp",
    "plan": "Business+",
    "total_users": 450,
    "active_users_30d": 312,
    "dau": 218,
    "mau": 312,
    "dau_mau_ratio": round(218 / 312 * 100, 1),       # 69.9%
    "total_channels": 280,
    "inactive_channels_30d": 41,
    "archived_channels": 18,
    "messages_30d": 48200,
    "threads_30d": 6100,
    "thread_rate": round(6100 / 48200 * 100, 1),       # 12.7%
    "workflow_runs_30d": 2840,
    "canvas_views_30d": 8600,
    "lists_items_30d": 1420,
    "app_integrations": 23,
    "slack_connect_channels": 7,
    "huddle_minutes_30d": 14200,
    "files_shared_30d": 3180,
    "reactions_30d": 21400,
}

# ── 12-week DAU/MAU and message volume trend ──────────────────────────────────

def _weeks_ago(n: int) -> str:
    d = date.today() - timedelta(weeks=n)
    return d.strftime("W%U")

WEEKLY_TREND = [
    {"week": _weeks_ago(11), "dau": 188, "mau": 295, "messages": 3800, "workflow_runs": 210},
    {"week": _weeks_ago(10), "dau": 194, "mau": 298, "messages": 4100, "workflow_runs": 230},
    {"week": _weeks_ago(9),  "dau": 200, "mau": 300, "messages": 4050, "workflow_runs": 245},
    {"week": _weeks_ago(8),  "dau": 196, "mau": 299, "messages": 3950, "workflow_runs": 220},
    {"week": _weeks_ago(7),  "dau": 204, "mau": 303, "messages": 4200, "workflow_runs": 255},
    {"week": _weeks_ago(6),  "dau": 209, "mau": 306, "messages": 4400, "workflow_runs": 260},
    {"week": _weeks_ago(5),  "dau": 212, "mau": 308, "messages": 4500, "workflow_runs": 270},
    {"week": _weeks_ago(4),  "dau": 210, "mau": 307, "messages": 4350, "workflow_runs": 265},
    {"week": _weeks_ago(3),  "dau": 215, "mau": 309, "messages": 4600, "workflow_runs": 280},
    {"week": _weeks_ago(2),  "dau": 216, "mau": 310, "messages": 4700, "workflow_runs": 290},
    {"week": _weeks_ago(1),  "dau": 218, "mau": 312, "messages": 4820, "workflow_runs": 295},
    {"week": _weeks_ago(0),  "dau": 218, "mau": 312, "messages": 4870, "workflow_runs": 300},
]

# ── Channels ──────────────────────────────────────────────────────────────────
# health: "active" | "low_engagement" | "inactive" | "governance_issue"
# governance issues: naming (no prefix), too broad, channel sprawl

CHANNELS = [
    {
        "id": "C001", "name": "general", "purpose": "Company-wide announcements and water cooler chat",
        "is_private": False, "member_count": 450, "messages_30d": 1820,
        "threads_30d": 142, "thread_rate": 7.8, "reactions_30d": 2840,
        "active_posters_30d": 187, "canvas_count": 3, "last_message_days_ago": 0,
        "days_since_created": 1240, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C002", "name": "engineering", "purpose": "Engineering team discussion and technical decisions",
        "is_private": False, "member_count": 82, "messages_30d": 6400,
        "threads_30d": 1280, "thread_rate": 20.0, "reactions_30d": 3200,
        "active_posters_30d": 68, "canvas_count": 14, "last_message_days_ago": 0,
        "days_since_created": 980, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C003", "name": "sales", "purpose": "Sales team collaboration and deal updates",
        "is_private": False, "member_count": 67, "messages_30d": 4100,
        "threads_30d": 480, "thread_rate": 11.7, "reactions_30d": 1640,
        "active_posters_30d": 54, "canvas_count": 8, "last_message_days_ago": 0,
        "days_since_created": 820, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C004", "name": "random", "purpose": "Non-work banter and memes",
        "is_private": False, "member_count": 450, "messages_30d": 2100,
        "threads_30d": 98, "thread_rate": 4.7, "reactions_30d": 5100,
        "active_posters_30d": 142, "canvas_count": 0, "last_message_days_ago": 0,
        "days_since_created": 1238, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C005", "name": "customer-success", "purpose": "CSM team, account health, QBRs",
        "is_private": False, "member_count": 34, "messages_30d": 2200,
        "threads_30d": 360, "thread_rate": 16.4, "reactions_30d": 820,
        "active_posters_30d": 29, "canvas_count": 22, "last_message_days_ago": 1,
        "days_since_created": 610, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C006", "name": "design", "purpose": "Design team: mockups, reviews, brand",
        "is_private": False, "member_count": 28, "messages_30d": 1840,
        "threads_30d": 390, "thread_rate": 21.2, "reactions_30d": 1920,
        "active_posters_30d": 24, "canvas_count": 11, "last_message_days_ago": 0,
        "days_since_created": 720, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C007", "name": "data-science", "purpose": "ML, analytics, and data platform",
        "is_private": False, "member_count": 31, "messages_30d": 2800,
        "threads_30d": 640, "thread_rate": 22.9, "reactions_30d": 980,
        "active_posters_30d": 28, "canvas_count": 9, "last_message_days_ago": 0,
        "days_since_created": 490, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C008", "name": "product", "purpose": "Product management, roadmap, specs",
        "is_private": False, "member_count": 45, "messages_30d": 3100,
        "threads_30d": 560, "thread_rate": 18.1, "reactions_30d": 1200,
        "active_posters_30d": 38, "canvas_count": 19, "last_message_days_ago": 0,
        "days_since_created": 900, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C009", "name": "announcements", "purpose": "Company-wide announcements (read-mostly)",
        "is_private": False, "member_count": 450, "messages_30d": 18,
        "threads_30d": 42, "thread_rate": 100.0, "reactions_30d": 1840,
        "active_posters_30d": 4, "canvas_count": 1, "last_message_days_ago": 2,
        "days_since_created": 1230, "health": "low_engagement",
        "governance_flag": "Low poster diversity — only 4 people post in a 450-member channel",
    },
    {
        "id": "C010", "name": "proj-q1-planning-2024", "purpose": "Q1 2024 planning (completed)",
        "is_private": False, "member_count": 23, "messages_30d": 0,
        "threads_30d": 0, "thread_rate": 0, "reactions_30d": 0,
        "active_posters_30d": 0, "canvas_count": 3, "last_message_days_ago": 48,
        "days_since_created": 380, "health": "inactive",
        "governance_flag": "No activity for 48 days — candidate for archiving",
    },
    {
        "id": "C011", "name": "old-marketing-stuff", "purpose": "",
        "is_private": False, "member_count": 14, "messages_30d": 0,
        "threads_30d": 0, "thread_rate": 0, "reactions_30d": 0,
        "active_posters_30d": 0, "canvas_count": 0, "last_message_days_ago": 92,
        "days_since_created": 680, "health": "inactive",
        "governance_flag": "No activity for 92 days, no purpose set — archive or delete",
    },
    {
        "id": "C012", "name": "legal", "purpose": "Legal and compliance discussions",
        "is_private": True, "member_count": 8, "messages_30d": 340,
        "threads_30d": 88, "thread_rate": 25.9, "reactions_30d": 120,
        "active_posters_30d": 7, "canvas_count": 6, "last_message_days_ago": 1,
        "days_since_created": 520, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C013", "name": "hiring", "purpose": "Recruiting coordination and candidate reviews",
        "is_private": True, "member_count": 18, "messages_30d": 920,
        "threads_30d": 210, "thread_rate": 22.8, "reactions_30d": 380,
        "active_posters_30d": 15, "canvas_count": 5, "last_message_days_ago": 0,
        "days_since_created": 440, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C014", "name": "engineering-backend", "purpose": "Backend systems and APIs",
        "is_private": False, "member_count": 44, "messages_30d": 3600,
        "threads_30d": 810, "thread_rate": 22.5, "reactions_30d": 1400,
        "active_posters_30d": 38, "canvas_count": 7, "last_message_days_ago": 0,
        "days_since_created": 320, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C015", "name": "engineering-frontend", "purpose": "Frontend, web, and mobile",
        "is_private": False, "member_count": 38, "messages_30d": 2800,
        "threads_30d": 600, "thread_rate": 21.4, "reactions_30d": 1100,
        "active_posters_30d": 32, "canvas_count": 5, "last_message_days_ago": 0,
        "days_since_created": 318, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C016", "name": "test-channel-do-not-use", "purpose": "",
        "is_private": False, "member_count": 3, "messages_30d": 0,
        "threads_30d": 0, "thread_rate": 0, "reactions_30d": 0,
        "active_posters_30d": 0, "canvas_count": 0, "last_message_days_ago": 120,
        "days_since_created": 125, "health": "governance_issue",
        "governance_flag": "Test channel left open — delete immediately",
    },
    {
        "id": "C017", "name": "SALES-LEADS", "purpose": "Hot leads and pipeline",
        "is_private": False, "member_count": 22, "messages_30d": 580,
        "threads_30d": 96, "thread_rate": 16.6, "reactions_30d": 220,
        "active_posters_30d": 18, "canvas_count": 2, "last_message_days_ago": 1,
        "days_since_created": 210, "health": "governance_issue",
        "governance_flag": "Channel name uses ALL CAPS — violates naming convention",
    },
    {
        "id": "C018", "name": "finance", "purpose": "Finance team and budget tracking",
        "is_private": True, "member_count": 12, "messages_30d": 460,
        "threads_30d": 98, "thread_rate": 21.3, "reactions_30d": 140,
        "active_posters_30d": 10, "canvas_count": 4, "last_message_days_ago": 1,
        "days_since_created": 810, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C019", "name": "marketing", "purpose": "Marketing campaigns and content",
        "is_private": False, "member_count": 41, "messages_30d": 1600,
        "threads_30d": 220, "thread_rate": 13.8, "reactions_30d": 740,
        "active_posters_30d": 32, "canvas_count": 6, "last_message_days_ago": 0,
        "days_since_created": 760, "health": "active",
        "governance_flag": None,
    },
    {
        "id": "C020", "name": "ops-q2-project", "purpose": "Q2 operations project (archived topic)",
        "is_private": False, "member_count": 17, "messages_30d": 2,
        "threads_30d": 0, "thread_rate": 0, "reactions_30d": 4,
        "active_posters_30d": 1, "canvas_count": 1, "last_message_days_ago": 31,
        "days_since_created": 290, "health": "inactive",
        "governance_flag": "Nearly inactive (31 days) — review for archiving",
    },
]

# ── At-risk users ─────────────────────────────────────────────────────────────

AT_RISK_USERS = [
    {"id": "U001", "name": "Marcus Webb",       "email": "m.webb@acmecorp.com",       "department": "Sales",          "role": "Account Executive",     "days_inactive": 28, "last_seen_channel": "#sales",           "licensed": True},
    {"id": "U002", "name": "Priya Nair",        "email": "p.nair@acmecorp.com",        "department": "Engineering",    "role": "Software Engineer",     "days_inactive": 22, "last_seen_channel": "#engineering",     "licensed": True},
    {"id": "U003", "name": "James Holloway",    "email": "j.holloway@acmecorp.com",    "department": "Marketing",      "role": "Content Strategist",    "days_inactive": 35, "last_seen_channel": "#marketing",       "licensed": True},
    {"id": "U004", "name": "Sofia Reyes",       "email": "s.reyes@acmecorp.com",       "department": "Operations",     "role": "Ops Coordinator",       "days_inactive": 19, "last_seen_channel": "#general",         "licensed": True},
    {"id": "U005", "name": "Derek Bourne",      "email": "d.bourne@acmecorp.com",      "department": "Sales",          "role": "SDR",                   "days_inactive": 42, "last_seen_channel": "#sales",           "licensed": True},
    {"id": "U006", "name": "Hannah Winters",    "email": "h.winters@acmecorp.com",     "department": "Finance",        "role": "Financial Analyst",     "days_inactive": 16, "last_seen_channel": "#finance",         "licensed": True},
    {"id": "U007", "name": "Caleb Osei",        "email": "c.osei@acmecorp.com",        "department": "HR",             "role": "HR Business Partner",   "days_inactive": 58, "last_seen_channel": "#general",         "licensed": True},
    {"id": "U008", "name": "Tanya Petrova",     "email": "t.petrova@acmecorp.com",     "department": "Engineering",    "role": "QA Engineer",           "days_inactive": 14, "last_seen_channel": "#engineering",     "licensed": True},
    {"id": "U009", "name": "Brian Nakamura",    "email": "b.nakamura@acmecorp.com",    "department": "Product",        "role": "Product Manager",       "days_inactive": 21, "last_seen_channel": "#product",         "licensed": True},
    {"id": "U010", "name": "Lily Okafor",       "email": "l.okafor@acmecorp.com",      "department": "Customer Success","role": "CSM",                  "days_inactive": 17, "last_seen_channel": "#customer-success","licensed": True},
]

# ── Feature adoption ──────────────────────────────────────────────────────────

FEATURE_ADOPTION = {
    "canvas": {
        "label": "Canvas",
        "description": "Slack's collaborative document feature — meeting notes, wikis, playbooks",
        "adoption_pct": 38.0,
        "monthly_views": 8600,
        "active_creators": 62,
        "top_channels": ["engineering", "product", "customer-success"],
        "maturity": "Adoption",
        "benchmark_pct": 55.0,
        "insight": "Canvas adoption at 38% — below the 55% Business+ benchmark. Engineering and Product are leading; Sales and Marketing haven't started.",
    },
    "lists": {
        "label": "Lists",
        "description": "Slack Lists for task tracking and project management",
        "adoption_pct": 22.0,
        "monthly_views": 1420,
        "active_creators": 28,
        "top_channels": ["product", "engineering", "hiring"],
        "maturity": "Awareness",
        "benchmark_pct": 40.0,
        "insight": "Lists adoption at 22% — significantly below the 40% benchmark. Strong opportunity to drive adoption in Sales and Customer Success.",
    },
    "workflow_builder": {
        "label": "Workflow Builder",
        "description": "No-code automation — alerts, approvals, onboarding, daily standups",
        "adoption_pct": 61.0,
        "monthly_views": 2840,
        "active_creators": 18,
        "top_channels": ["engineering", "sales", "hiring"],
        "maturity": "Value Realization",
        "benchmark_pct": 60.0,
        "insight": "Workflow Builder at 61% — at benchmark. 2,840 runs/month shows strong automation value. Expand to HR onboarding and CS renewal workflows.",
    },
    "slack_connect": {
        "label": "Slack Connect",
        "description": "External collaboration channels with customers, partners, and vendors",
        "adoption_pct": 14.0,
        "monthly_views": 7,
        "active_creators": 7,
        "top_channels": ["sales"],
        "maturity": "Awareness",
        "benchmark_pct": 35.0,
        "insight": "Slack Connect at 14% — well below the 35% benchmark. Only 7 external channels. Sales is the only team using it; expand to Customer Success for customer engagement.",
    },
    "huddles": {
        "label": "Huddles",
        "description": "Audio-first quick calls within Slack channels and DMs",
        "adoption_pct": 52.0,
        "monthly_views": 14200,
        "active_creators": 98,
        "top_channels": ["engineering", "design", "data-science"],
        "maturity": "Adoption",
        "benchmark_pct": 50.0,
        "insight": "Huddles at 52% — slightly above benchmark. 14,200 minutes/month is strong. Drive adoption in Sales for quick deal syncs.",
    },
    "apps": {
        "label": "App Integrations",
        "description": "Third-party apps connected to Slack (Jira, Salesforce, GitHub, etc.)",
        "adoption_pct": 75.0,
        "monthly_views": 23,
        "active_creators": 23,
        "top_channels": ["engineering", "sales", "product"],
        "maturity": "Optimization",
        "benchmark_pct": 70.0,
        "insight": "App integrations at 75% — above benchmark with 23 apps connected. Consider auditing for unused or redundant apps.",
    },
}

# ── Governance summary ────────────────────────────────────────────────────────

GOVERNANCE = {
    "total_channels": 280,
    "inactive_channels": 41,
    "channels_no_purpose": 38,
    "channels_naming_violation": 12,
    "channels_over_threshold": 8,    # channels with >500 members (too broad)
    "private_channel_pct": 31.0,
    "avg_channel_age_days": 480,
    "recommended_archives": 19,
    "naming_convention": "lowercase-hyphenated, optional dept prefix (e.g. eng-, sales-, cs-)",
}
