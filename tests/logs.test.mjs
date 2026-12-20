import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let vite, Logs;
before(async () => {
  vite = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  Logs = (await vite.ssrLoadModule("/src/Logs.jsx")).default;
});
after(() => vite.close());

function renderLogs(initialFilter, disconnected = true) {
  return renderToStaticMarkup(
    createElement(Logs, { sample: true, initialFilter, disconnected }),
  );
}

function inspector(...args) {
  const html = renderLogs(...args);
  return html.slice(html.indexOf("<aside"));
}

for (const [event, time, source, state] of [
  ["Configuration updated", "18:40:02", "Security", "Info"],
  ["Nightly export finished", "18:38:45", "Task", "Complete"],
  ["Journal switched", "18:35:08", "System", "Info"],
  ["Login succeeded", "18:32:16", "Security", "Info"],
  ["Queue check finished", "18:31:55", "Task", "Complete"],
]) {
  test(`sample inspector shows only event details for ${event}`, () => {
    const html = inspector(event);
    for (const value of [`<h2>${event}</h2>`, time, source, state])
      assert.ok(html.includes(value), value);
    assert.doesNotMatch(html, /application|Namespace|USER|api\/orders|inspection-hint|Requests cannot reach/i);
  });
}

test("only the web application matches its path and offers inspection", () => {
  const html = renderLogs("/api/orders");
  assert.equal(html.match(/<tbody>(.*?)<\/tbody>/s)[1].match(/<tr\b/g).length, 1);
  const details = inspector("/api/orders");
  for (const value of ["<h2>/api/orders disabled</h2>", "18:42:11", "Web application",
    "Disabled", "Namespace", "USER", "Requests cannot reach", "Inspect application"])
    assert.ok(details.includes(value), value);
});

test("sample filters match timeline values, not keys or inspector metadata", () => {
  for (const query of ["raw", "sample", "true", "Source", "USER"])
    assert.match(renderLogs(query), /Showing 0 sample events</, query);
  assert.match(renderLogs("18:38"), /Showing 1 sample event</);
  assert.match(renderLogs("sEcUrItY"), /Showing 2 sample events</);
  assert.match(renderLogs("complete"), /Showing 2 sample events</);
  assert.match(renderLogs(""), /Showing 6 sample events</);
});

test("no matching event leaves no stale details or action", () => {
  const html = inspector("nonexistent fixture");
  assert.match(html, /Select an event/);
  assert.doesNotMatch(html, /Inspect application|api\/orders/);
});

test("only disconnected local samples provide a status beside the inspection button", () => {
  assert.match(inspector("/api/orders"), /Inspect application<\/button><p id="inspection-hint" role="status">/);
  assert.doesNotMatch(inspector("/api/orders", false), /inspection-hint/);
});

test("the log footer uses singular only for one event", () => {
  assert.match(renderLogs("/api/orders"), /Showing 1 sample event</);
  assert.match(renderLogs("Task"), /Showing 2 sample events</);
  assert.match(renderLogs("no such event"), /Showing 0 sample events</);
});
