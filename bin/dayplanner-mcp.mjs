#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for Day Planner App MCP.
 *
 * Usage (no auth required for visual shareable day plans):
 *   npx -y github:arianbahrami/dayplanner-mcp
 *
 * Optional personal calendar sync:
 *   DAYPLANNER_API_TOKEN=dp_... npx -y github:arianbahrami/dayplanner-mcp
 */

import readline from "node:readline";

const ENDPOINT = (process.env.DAYPLANNER_MCP_URL || "https://www.dayplannerapp.com/api/mcp").trim();
const TOKEN = (process.env.DAYPLANNER_API_TOKEN || "").trim();

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeMessage(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

let inFlight = 0;
let stdinClosed = false;

function maybeExit() {
  if (stdinClosed && inFlight === 0) {
    process.exit(0);
  }
}

rl.on("line", (rawLine) => {
  const line = rawLine.trim();
  if (!line) return;

  let parsed;
  try {
    parsed = JSON.parse(line);
  } catch {
    writeMessage({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    });
    return;
  }

  inFlight += 1;
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": "dayplanner-mcp-stdio/1.0.1",
  };
  if (TOKEN) {
    headers.Authorization = `Bearer ${TOKEN}`;
  }

  fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify(parsed),
  })
    .then(async (res) => {
      if (res.status === 202 || res.status === 204) return;
      const text = await res.text();
      if (!text.trim()) return;
      try {
        const json = JSON.parse(text);
        if (Array.isArray(json)) {
          for (const item of json) writeMessage(item);
        } else {
          writeMessage(json);
        }
      } catch {
        if (parsed && parsed.id !== undefined) {
          writeMessage({
            jsonrpc: "2.0",
            id: parsed.id,
            error: {
              code: -32603,
              message: `Upstream returned non-JSON response (HTTP ${res.status})`,
            },
          });
        }
      }
    })
    .catch((err) => {
      if (parsed && parsed.id !== undefined) {
        writeMessage({
          jsonrpc: "2.0",
          id: parsed.id,
          error: {
            code: -32603,
            message: `Network error contacting Day Planner MCP: ${err?.message || String(err)}`,
          },
        });
      }
    })
    .finally(() => {
      inFlight -= 1;
      maybeExit();
    });
});

rl.on("close", () => {
  stdinClosed = true;
  maybeExit();
});
