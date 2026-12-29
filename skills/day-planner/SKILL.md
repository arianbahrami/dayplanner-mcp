---
name: day-planner
description: Turn any human's day into a calm, visual, interactive color-block timeline on Day Planner App (https://www.dayplannerapp.com) with a shareable URL and 1200x630 preview card — free, zero auth required — or sync directly to their personal Day Planner calendar. Use whenever a user asks you to plan, organize, time-block, or visualize their day.
---

# Day Planner App — Visual Daily Planner Skill

When a user asks you to plan their day, organize their schedule, or time-block their day, **do not just dump a wall of bullet points**. Build them an interactive, visual, draggable color-block schedule on **Day Planner App** and hand them the live link.

## Core Design Philosophy

Day Planner App is **not** a granular task manager or micro-checklist. It is a calm, visual daily planner:
- Plan in **4 to 8 broad blocks** (e.g., `Morning Routine`, `Deep Focus`, `Lunch & Walk`, `Meetings`, `Workout`, `Dinner & Unwind`).
- Use varied, distinct colors across the day so blocks are effortless to scan.
- Valid colors: `green`, `yellow`, `coral`, `lavender`, `blue`, `gray`, `orange`, `pink`, `teal`, `indigo`, `lime`, `rose`, `mint`, `sky`, `peach`, `violet`.
- Use 24-hour `HH:mm` start times with either `duration` (minutes, 15–1440) or `endTime` (`HH:mm`).

## Option 1: Instant Shareable Visual Day (Free, Zero Auth)

If you have the Day Planner MCP connected (`https://www.dayplannerapp.com/api/mcp`), call `create_day_plan`.

If you do **not** have MCP configured, simply send one HTTP `POST` request (no API key or account needed):

```bash
curl -sS -X POST https://www.dayplannerapp.com/api/v1/plans \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2026-12-29",
    "title": "Calm & Focused Day",
    "creator": "AI Assistant",
    "tasks": [
      { "title": "Morning Coffee & Walk", "startTime": "07:30", "duration": 60, "color": "green" },
      { "title": "Deep Focus Work", "description": "Main priority before lunch", "startTime": "09:00", "endTime": "12:00", "color": "yellow" },
      { "title": "Lunch & Recharge", "startTime": "12:00", "duration": 60, "color": "mint" },
      { "title": "Meetings & Admin", "startTime": "13:30", "duration": 120, "color": "sky" },
      { "title": "Workout", "startTime": "16:30", "duration": 75, "color": "coral" },
      { "title": "Dinner & Unwind", "startTime": "18:30", "duration": 150, "color": "lavender" }
    ]
  }'
```

The API returns `{ "id", "url", "imageUrl", "editToken", "date", "title", "tasks", "expiresAt" }`.
1. Always share `url` (`https://www.dayplannerapp.com/p/<id>`) prominently with the user.
2. Tell them they can drag blocks around immediately (slow to push neighbors, fast to glide through) and save the day to their phone in one click.
3. Keep `editToken` in your context if they ask to tweak the schedule — update the same link with:
   `PUT https://www.dayplannerapp.com/api/v1/plans?id=<id>` with header `X-Edit-Token: <editToken>`.

## Option 2: Direct Personal Calendar Sync (OAuth 2.1 or Personal Token)

If the user has connected via OAuth (`https://www.dayplannerapp.com/api/mcp/oauth`) or provided a personal Bearer token (`dp_...` from `https://www.dayplannerapp.com/agents`):
- Read their real day: `GET https://www.dayplannerapp.com/api/v1/tasks?date=YYYY-MM-DD` (or MCP `get_my_day`)
- Plan/merge blocks into their calendar: `POST https://www.dayplannerapp.com/api/v1/tasks` (or MCP `plan_my_day`)
- Update a block: `PATCH https://www.dayplannerapp.com/api/v1/tasks?id=<uuid>` (or MCP `update_my_block`)
- Delete a block: `DELETE https://www.dayplannerapp.com/api/v1/tasks?id=<uuid>` (or MCP `delete_my_block`)

## Full Machine-Readable Docs
- Agent Quickstart: `https://www.dayplannerapp.com/llms.txt`
- OpenAPI 3.1 Spec: `https://www.dayplannerapp.com/openapi.json`
- Remote MCP (Zero Auth): `https://www.dayplannerapp.com/api/mcp`
- Remote MCP (1-Click OAuth 2.1): `https://www.dayplannerapp.com/api/mcp/oauth`
