import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from demo_data import WORKSPACE, WEEKLY_TREND, CHANNELS, AT_RISK_USERS, FEATURE_ADOPTION, GOVERNANCE
from ai import generate_governance_report

load_dotenv()

app = FastAPI(title="Slack Intelligence API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://*.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory cache for the AI report (generated once per server session)
_governance_report_cache = None


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/workspace")
def get_workspace():
    """High-level workspace stats and identity."""
    return WORKSPACE


@app.get("/trend")
def get_trend():
    """12-week DAU/MAU and message volume trend."""
    return WEEKLY_TREND


@app.get("/channels")
def get_channels(health: str = "all"):
    """
    All channels with health signals.
    ?health=active|inactive|governance_issue|low_engagement|all
    """
    if health == "all":
        return CHANNELS
    return [c for c in CHANNELS if c["health"] == health]


@app.get("/channels/stats")
def channel_stats():
    """Aggregate channel statistics."""
    active = sum(1 for c in CHANNELS if c["health"] == "active")
    inactive = sum(1 for c in CHANNELS if c["health"] == "inactive")
    governance = sum(1 for c in CHANNELS if c["health"] == "governance_issue")
    low_eng = sum(1 for c in CHANNELS if c["health"] == "low_engagement")
    with_issues = sum(1 for c in CHANNELS if c["governance_flag"])
    avg_thread_rate = round(
        sum(c["thread_rate"] for c in CHANNELS if c["messages_30d"] > 0)
        / max(1, sum(1 for c in CHANNELS if c["messages_30d"] > 0)),
        1,
    )
    return {
        "total": len(CHANNELS),
        "active": active,
        "inactive": inactive,
        "governance_issues": governance,
        "low_engagement": low_eng,
        "with_flags": with_issues,
        "avg_thread_rate": avg_thread_rate,
        "top_by_messages": sorted(
            [{"name": c["name"], "messages_30d": c["messages_30d"]} for c in CHANNELS],
            key=lambda x: x["messages_30d"], reverse=True
        )[:5],
    }


@app.get("/users/at-risk")
def get_at_risk_users():
    """Users inactive for 14+ days, sorted by days inactive descending."""
    return sorted(AT_RISK_USERS, key=lambda u: u["days_inactive"], reverse=True)


@app.get("/users/stats")
def user_stats():
    """Aggregate user adoption stats."""
    return {
        "total_licensed": WORKSPACE["total_users"],
        "active_30d": WORKSPACE["active_users_30d"],
        "adoption_pct": round(WORKSPACE["active_users_30d"] / WORKSPACE["total_users"] * 100, 1),
        "dau": WORKSPACE["dau"],
        "mau": WORKSPACE["mau"],
        "dau_mau_ratio": WORKSPACE["dau_mau_ratio"],
        "at_risk_count": len(AT_RISK_USERS),
        "at_risk_pct": round(len(AT_RISK_USERS) / WORKSPACE["total_users"] * 100, 1),
    }


@app.get("/adoption")
def get_adoption():
    """Feature adoption rates vs benchmarks."""
    return FEATURE_ADOPTION


@app.get("/governance")
def get_governance():
    """Workspace governance summary."""
    return GOVERNANCE


@app.post("/advisor")
def governance_advisor():
    """
    AI-powered governance report from Claude.
    Result cached in memory for the server session.
    """
    global _governance_report_cache

    if not os.getenv("ANTHROPIC_API_KEY"):
        raise HTTPException(status_code=500, detail="ANTHROPIC_API_KEY not configured")

    if _governance_report_cache is not None:
        return {**_governance_report_cache, "cached": True}

    report = generate_governance_report(
        WORKSPACE, CHANNELS, FEATURE_ADOPTION, GOVERNANCE, AT_RISK_USERS
    )
    _governance_report_cache = report
    return {**report, "cached": False}
