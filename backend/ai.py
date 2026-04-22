"""Claude-powered Slack workspace governance advisor."""

import os
import json
import anthropic

SYSTEM_PROMPT = """You are a Senior Slack Customer Success Manager with expertise in workspace governance, adoption, and platform best practices.

Your job is to analyze a Slack workspace's health data and produce a concise, actionable governance report.

Output rules:
- Return pure JSON only — no markdown fences, no extra text
- JSON structure: { "overall_health": "good|fair|poor", "summary": string (2-3 sentences), "priorities": [array of 4 objects], "quick_wins": [array of 3 strings] }
- Each priority object: { "area": string, "finding": string, "action": string, "impact": "high|medium|low" }
- quick_wins: 3 things that can be done in under 1 hour
- Be specific — use actual numbers and channel names from the data"""


def build_governance_prompt(workspace: dict, channels: list, features: dict, governance: dict, at_risk_users: list) -> str:
    inactive_channels = [c for c in channels if c["health"] == "inactive"]
    governance_issues = [c for c in channels if c["health"] == "governance_issue"]
    low_engagement = [c for c in channels if c["health"] == "low_engagement"]

    below_benchmark = [
        f"{v['label']} ({v['adoption_pct']}% vs {v['benchmark_pct']}% benchmark)"
        for k, v in features.items() if v["adoption_pct"] < v["benchmark_pct"]
    ]
    above_benchmark = [
        f"{v['label']} ({v['adoption_pct']}%)"
        for k, v in features.items() if v["adoption_pct"] >= v["benchmark_pct"]
    ]

    return f"""Analyze this Slack workspace and return JSON governance report.

Workspace: {workspace['name']} ({workspace['plan']} plan)
Total users: {workspace['total_users']} licensed, {workspace['active_users_30d']} active (30d)
DAU/MAU: {workspace['dau']}/{workspace['mau']} = {workspace['dau_mau_ratio']}%
Messages (30d): {workspace['messages_30d']:,}
Thread rate: {workspace['thread_rate']}%
Workflow runs (30d): {workspace['workflow_runs_30d']:,}
Canvas views (30d): {workspace['canvas_views_30d']:,}
Slack Connect channels: {workspace['slack_connect_channels']}

Channel health:
- Total: {governance['total_channels']}
- Inactive (30d+): {governance['inactive_channels']}
- No purpose set: {governance['channels_no_purpose']}
- Naming violations: {governance['channels_naming_violation']}
- Recommended for archive: {governance['recommended_archives']}

Specific issues:
- Inactive channels: {[c['name'] for c in inactive_channels[:5]]}
- Governance violations: {[f"#{c['name']}: {c['governance_flag']}" for c in governance_issues]}
- Low engagement: {[f"#{c['name']}: {c['governance_flag']}" for c in low_engagement]}

Feature adoption vs benchmark:
- Below benchmark: {below_benchmark}
- At or above benchmark: {above_benchmark}

At-risk users: {len(at_risk_users)} users inactive 14+ days
- Most critical: {at_risk_users[0]['name']} ({at_risk_users[0]['days_inactive']} days, {at_risk_users[0]['department']}), {at_risk_users[4]['name']} ({at_risk_users[4]['days_inactive']} days)

Return JSON only."""


def generate_governance_report(workspace, channels, features, governance, at_risk_users) -> dict:
    client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

    prompt = build_governance_prompt(workspace, channels, features, governance, at_risk_users)

    response = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1024,
        system=[{"type": "text", "text": SYSTEM_PROMPT, "cache_control": {"type": "ephemeral"}}],
        messages=[{"role": "user", "content": prompt}],
    )

    text = response.content[0].text.strip()
    if text.startswith("```"):
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
    return json.loads(text.strip())
