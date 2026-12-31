# Day Planner App — Free Remote MCP Server & Agent Skill

Turn any AI-planned day into a **calm, visual, draggable color-block timeline** — instead of a wall of bullet points buried in chat.

[![Live Visual Preview](https://www.dayplannerapp.com/api/og?id=r5cagj7k4c)](https://www.dayplannerapp.com/p/r5cagj7k4c)

- **100% Free & Open** — Zero API key or account needed to create interactive shareable visual day plans.
- **Remote MCP (Zero Auth):** `https://www.dayplannerapp.com/api/mcp`
- **Remote MCP (1-Click Google OAuth 2.1):** `https://www.dayplannerapp.com/api/mcp/oauth`
- **Live Interactive Demo:** https://www.dayplannerapp.com/p/r5cagj7k4c
- **Agent Docs (`llms.txt`):** https://www.dayplannerapp.com/llms.txt
- **OpenAPI 3.1 Spec:** https://www.dayplannerapp.com/openapi.json
- **AI Catalog:** https://www.dayplannerapp.com/.well-known/ai-catalog.json
- **Setup & Personal Tokens:** https://www.dayplannerapp.com/agents
- **Glama MCP Connector:** [Day Planner App on Glama](https://glama.ai/mcp/connectors/com.dayplannerapp/day-planner-app-visual-daily-planner) (browse tools, score & test online in MCP Inspector)

[![Day Planner App MCP connector](https://glama.ai/mcp/connectors/com.dayplannerapp/day-planner-app-visual-daily-planner/badges/score.svg)](https://glama.ai/mcp/connectors/com.dayplannerapp/day-planner-app-visual-daily-planner)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/arianbahrami/dayplanner-mcp)

- **Official MCP Registry:** `io.github.arianbahrami/dayplanner-mcp`

---

## Quick Connect (Zero Auth)

[![Add to Claude](https://img.shields.io/badge/Connect%20in%20Claude-Remote%20MCP-D97757?style=for-the-badge)](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Day%20Planner%20App&connectorUrl=https%3A%2F%2Fwww.dayplannerapp.com%2Fapi%2Fmcp)

Add this remote MCP server to **Claude**, **Cursor**, **Antigravity**, or any Streamable HTTP MCP client:

```json
{
  "mcpServers": {
    "day-planner": {
      "url": "https://www.dayplannerapp.com/api/mcp"
    }
  }
}
```

### Personal Calendar Sync — Option A: 1-Click OAuth 2.1 (Recommended)

Connect to the OAuth-enabled endpoint in **Claude**, **ChatGPT**, **Cursor**, or any MCP OAuth 2.1 client — you will be prompted to sign in with Google in one click, with no manual API keys:

```json
{
  "mcpServers": {
    "day-planner": {
      "url": "https://www.dayplannerapp.com/api/mcp/oauth"
    }
  }
}
```

### Personal Calendar Sync — Option B: Personal Bearer Token

Alternatively, generate a free personal Bearer token at https://www.dayplannerapp.com/agents so your agent can read and update your real Day Planner calendar directly (syncing to your phone with push reminders):

```json
{
  "mcpServers": {
    "day-planner": {
      "url": "https://www.dayplannerapp.com/api/mcp",
      "headers": {
        "Authorization": "Bearer dp_YOUR_PERSONAL_TOKEN"
      }
    }
  }
}
```

### Local `stdio` Bridge (for stdio-only MCP clients)

Published on npm ([`dayplanner-mcp`](https://www.npmjs.com/package/dayplanner-mcp)) — zero dependencies, Node 18+:

```json
{
  "mcpServers": {
    "day-planner": {
      "command": "npx",
      "args": ["-y", "dayplanner-mcp"]
    }
  }
}
```

*(Set `"env": { "DAYPLANNER_API_TOKEN": "dp_..." }` if you also want personal calendar sync over stdio.)*

---

## Install as an Agent Skill (`SKILL.md`)

Works with **Claude Code**, **Cursor**, **Codex**, **Antigravity**, **OpenClaw**, and any agent supporting the open [Agent Skills](https://skills.sh) format:

```bash
npx skills add arianbahrami/dayplanner-mcp
```

Or read [`skills/day-planner/SKILL.md`](./skills/day-planner/SKILL.md) directly.

---

## Available MCP Tools

### Public Tools (Free, No Authentication Required)

| Tool | Description |
| --- | --- |
| `create_day_plan` | Build a color-coded visual day schedule (4–8 broad blocks) and return a shareable interactive URL (`/p/<id>`), dynamic PNG preview card (`/api/og?id=<id>`), and `editToken`. Automatically resolves any overlapping times. |
| `get_day_plan` | Fetch an existing shared day plan by plan ID or URL. |
| `update_day_plan` | Iterate on an existing shared plan using its `editToken` on the same URL. |

### Personal Sync Tools (OAuth 2.1 or Free Bearer Token)

| Tool | Description |
| --- | --- |
| `get_my_day` | Read the human's actual Day Planner schedule for a given `YYYY-MM-DD` date. |
| `plan_my_day` | Write or merge color blocks directly into the human's calendar (syncs to phone + reminders). |
| `update_my_block` | Move, resize, rename, or recolor an existing block. |
| `delete_my_block` | Remove a block from the calendar. |

---

## Plain REST API (for Non-MCP Bots)

Any HTTP agent can create a visual day in one `POST`:

```bash
curl -X POST https://www.dayplannerapp.com/api/v1/plans \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2026-12-29",
    "title": "Calm & Focused Day",
    "creator": "My AI",
    "tasks": [
      { "title": "Morning Walk", "startTime": "07:30", "duration": 60, "color": "green" },
      { "title": "Deep Focus", "startTime": "09:00", "endTime": "12:00", "color": "yellow" },
      { "title": "Workout", "startTime": "16:30", "duration": 75, "color": "coral" },
      { "title": "Dinner & Unwind", "startTime": "18:30", "duration": 120, "color": "lavender" }
    ]
  }'
```

## License

MIT — see [LICENSE](./LICENSE).
