import http from "node:http";
import { URL } from "node:url";

import { store } from "./data/mock_store.js";

const PORT = process.env.PORT || 8080;

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8"
  });
  response.end(JSON.stringify(payload, null, 2));
}

function notFound(response) {
  sendJson(response, 404, { error: "Not found" });
}

function badRequest(response, message) {
  sendJson(response, 400, { error: message });
}

async function readJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

function buildRecommendations(dailyStats) {
  const recommendations = [];

  if (dailyStats.sleepHours < 6.5) {
    recommendations.push("Protect the first work block for demanding tasks after short sleep nights.");
  }

  if (dailyStats.distractingMinutes > 120) {
    recommendations.push("Reclassify or mute your top distracting apps during focus sessions.");
  }

  if (dailyStats.focusSessionsCompleted < 3) {
    recommendations.push("Aim for one additional 25-minute session before 3 PM.");
  }

  if (recommendations.length === 0) {
    recommendations.push("Keep your current cadence and review the weekly trend before making changes.");
  }

  return recommendations;
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const { pathname } = url;

  if (request.method === "GET" && pathname === "/health") {
    sendJson(response, 200, {
      status: "ok",
      service: "ai-productivity-behavior-insight-api",
      timestamp: new Date().toISOString()
    });
    return;
  }

  if (request.method === "GET" && pathname.startsWith("/v1/dashboard/")) {
    const userId = pathname.split("/").at(-1);
    const dashboard = store.dashboards[userId];

    if (!dashboard) {
      notFound(response);
      return;
    }

    sendJson(response, 200, dashboard);
    return;
  }

  if (request.method === "GET" && pathname.startsWith("/v1/insights/")) {
    const userId = pathname.split("/").at(-1);
    const insightPayload = store.insights[userId];

    if (!insightPayload) {
      notFound(response);
      return;
    }

    sendJson(response, 200, {
      ...insightPayload,
      window: url.searchParams.get("window") || "weekly"
    });
    return;
  }

  if (request.method === "POST" && pathname === "/v1/usage-events") {
    const body = await readJsonBody(request);

    if (!body.userId || !body.appName || typeof body.minutes !== "number") {
      badRequest(response, "userId, appName, and numeric minutes are required");
      return;
    }

    store.usageEvents.push({
      ...body,
      receivedAt: new Date().toISOString()
    });

    sendJson(response, 202, { accepted: true, count: store.usageEvents.length });
    return;
  }

  if (request.method === "POST" && pathname === "/v1/focus-sessions") {
    const body = await readJsonBody(request);

    if (!body.userId || typeof body.plannedMinutes !== "number") {
      badRequest(response, "userId and numeric plannedMinutes are required");
      return;
    }

    store.focusSessions.push({
      ...body,
      receivedAt: new Date().toISOString()
    });

    sendJson(response, 202, { accepted: true, count: store.focusSessions.length });
    return;
  }

  if (request.method === "POST" && pathname === "/v1/sleep-entries") {
    const body = await readJsonBody(request);

    if (!body.userId || !body.sleepStart || !body.sleepEnd) {
      badRequest(response, "userId, sleepStart, and sleepEnd are required");
      return;
    }

    store.sleepEntries.push({
      ...body,
      receivedAt: new Date().toISOString()
    });

    sendJson(response, 202, { accepted: true, count: store.sleepEntries.length });
    return;
  }

  if (request.method === "POST" && pathname === "/v1/recommendations") {
    const body = await readJsonBody(request);

    if (!body.dailyStats) {
      badRequest(response, "dailyStats is required");
      return;
    }

    sendJson(response, 200, {
      generatedAt: new Date().toISOString(),
      recommendations: buildRecommendations(body.dailyStats)
    });
    return;
  }

  notFound(response);
});

server.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
