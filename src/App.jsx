import React, { useEffect, useState } from "react";
import {
  IconDatabase,
  IconInfoCircle,
  IconLogout,
  IconPlugConnected,
  IconChevronDown,
} from "@tabler/icons-react";
import { api } from "./api";
import { titles } from "./resources";
import { Button, ErrorBox, Search, Modal } from "./components";
import ResourceView from "./ResourceView";
import Logs from "./Logs";
import Explorer from "./Explorer";
import Workspace from "./Workspace";
const sections = Object.keys(titles);
export function App() {
  const [session, setSession] = useState(null),
    [schema, setSchema] = useState(null),
    [section, setSection] = useState("Logs"),
    [sampleHint, setSampleHint] = useState(false),
    [sample, setSample] = useState(false),
    [error, setError] = useState(null),
    [busy, setBusy] = useState(false),
    [focus, setFocus] = useState(""),
    [logSource, setLogSource] = useState("messages"),
    [search, setSearch] = useState(""),
    [connection, setConnection] = useState(false),
    [now, setNow] = useState(new Date());
  useEffect(() => {
    api("session")
      .then((s) => {
        setSession(s);
        if (s.connected) api("schema").then(setSchema).catch(setError);
      })
      .catch(setError);
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);
  async function connect(e, configured = false) {
    e?.preventDefault();
    if (!canConnect) return;
    setBusy(true);
    setError(null);
    try {
      const values = e ? Object.fromEntries(new FormData(e.target)) : {};
      const s = await api(
        "session",
        configured ? { configured: true, password: values.password } : values,
      );
      setSession(s);
      setSchema(await api("schema"));
      setSample(false);
      setConnection(false);
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }
  async function disconnect() {
    await api("session", undefined, "DELETE");
    setSession({ ...session, connected: false });
    setSchema(null);
    setConnection(false);
  }
  function navigate(next, name = "", source = "audit") {
    setSearch("");
    if (sample && !ready && !sampleOnly && next !== "Logs") {
      setSampleHint(true);
      return;
    }
    setSampleHint(false);
    if (sample && next !== "Logs") setSample(false);
    setSection(next);
    setFocus(name);
    setLogSource(source);
  }
  const [heading, subtitle] = titles[section];
  const sampleOnly = session?.sampleOnly === true;
  const showSample = sampleOnly || sample;
  const canConnect = Boolean(session) && !sampleOnly;
  const ready = !sampleOnly && session?.connected;
  return (
    <div className="app-shell">
      <header className="topbar">
        <a
          className="wordmark"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            navigate("Workspace");
          }}
        >
          IRIS <span>Workbench</span>
        </a>
        <nav aria-label="Main navigation">
          {sections.map((s) => (
            <button
              key={s}
              className={section === s ? "active" : ""}
              onClick={() => navigate(s)}
            >
              {s}
            </button>
          ))}
        </nav>
        <time>
          {now.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}{" "}
          {now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}
        </time>
        <button className="account" disabled={!canConnect} onClick={() => setConnection(true)}>
          <span>{session?.user?.[0] || "U"}</span>
          {sampleOnly ? "Static preview" : session?.user || "Connect"}
          <IconChevronDown size={15} />
        </button>
      </header>
      <div className="contextbar">
        <button className="instance" disabled={!canConnect} onClick={() => setConnection(true)}>
          <IconDatabase size={20} />
          {showSample
            ? sampleOnly ? "Fictional IRIS sample" : "Local IRIS / USER"
            : ready
              ? "IRIS / " + session.instance
              : "IRIS connection"}
          <IconChevronDown size={14} />
        </button>
        <select
          aria-label="Data mode"
          value={showSample ? "sample" : "live"}
          disabled={sampleOnly}
          onChange={(e) => {
            if (sampleOnly) return;
            setSampleHint(false);
            setSample(e.target.value === "sample");
            setSection("Logs");
            setFocus("");
          }}
        >
          {!sampleOnly && <option value="live">{ready ? "Live data" : "Disconnected"}</option>}
          <option value="sample">Design sample</option>
        </select>
        <div className="global-search">
          <Search
            value={search}
            onChange={setSearch}
            placeholder="Search workspace"
          />
          {search && (
            <div className="search-results">
              {sections
                .filter((s) =>
                  (s + " " + titles[s].join(" "))
                    .toLowerCase()
                    .includes(search.toLowerCase()),
                )
                .map((s) => (
                  <button key={s} onClick={() => navigate(s)}>
                    {s}
                  </button>
                ))}
              <button onClick={() => navigate("Logs", search, "audit")}>
                Find “{search}” in audit events
              </button>
            </div>
          )}
        </div>
      </div>
      {ready || showSample ? (
        <>
          <div className="content-heading">
            <h1>{heading}</h1>
            <p role="status">
              {sampleHint && sample && !ready && !sampleOnly
                ? "These events are fictional. Connect to IRIS to inspect live applications."
                : subtitle}
            </p>
          </div>
          <main className="workspace">
            {sampleOnly && section !== "Logs" ? (
              <div className="workspace-main">
                <h2>Live management runs locally</h2>
                <p>This static preview contains fictional log events. It cannot connect to IRIS, accept credentials, or apply management changes.</p>
                <p>Run the local Node portal with an instance you manage to use this area.</p>
                <Button onClick={() => navigate("Logs")}>View the design sample</Button>
              </div>
            ) : section === "Logs" ? (
              <Logs
                key={showSample ? "sample" : "live"}
                disconnected={sample && !ready && !sampleOnly}
                sample={showSample}
                onNavigate={navigate}
                initialFilter={focus}
                initialSource={showSample ? "messages" : logSource}
              />
            ) : section === "Workspace" ? (
              <Workspace session={session} onNavigate={navigate} />
            ) : section === "API explorer" ? (
              <Explorer schema={schema} />
            ) : (
              <ResourceView
                key={section}
                section={section}
                schema={schema}
                user={session.user}
                onNavigate={navigate}
                focusName={focus}
              />
            )}
          </main>
        </>
      ) : (
        <main className="connection-page">
          <div>
            <IconPlugConnected size={36} stroke={1.5} />
            <h1>Keep your instance in hand.</h1>
            <p>
              Connect to IRIS to inspect applications, follow events, and review
              changes.
            </p>
            <ErrorBox error={error} />
            {session?.configured ? (
              <>
                <p className="muted">
                  A local connection is configured for {session.instance}.
                  Enter the account password from your private credential file.
                </p>
                <form onSubmit={(e) => connect(e, true)}>
                  <label className="field">
                    Configured account password
                    <input name="password" type="password" autoComplete="current-password" required />
                  </label>
                  <Button primary disabled={busy} type="submit">
                    {busy ? "Connecting…" : "Connect local instance"}
                  </Button>
                </form>
                <Button onClick={() => setConnection(true)}>
                  Use another account
                </Button>
              </>
            ) : (
              <Button primary disabled={!canConnect} onClick={() => setConnection(true)}>
                Connect to IRIS
              </Button>
            )}
          </div>
          <div className="connection-note">
            <h2>
              A clear timeline.
              <br />
              The context to act.
            </h2>
            <p>
              Read the state, review the change, then verify it from the
              instance.
            </p>
            <Button onClick={() => { navigate("Logs", "", "messages"); setSample(true); }}>
              Explore the design sample
            </Button>
          </div>
        </main>
      )}
      <footer className="statusbar">
        <span>
          {showSample
            ? "Design study / Sample data"
            : ready
              ? `Connected as ${session.user}`
              : "Local management workspace"}
        </span>
        <span>
          <IconInfoCircle size={19} />
          {showSample
            ? "No live instance data shown"
            : ready
              ? "Changes require review before applying"
              : "Credentials stay on your local server"}
        </span>
      </footer>
      {connection && canConnect && (
        <Modal
          title={ready ? "Your connection" : "Connect to IRIS"}
          onClose={() => setConnection(false)}
        >
          <p className="muted">
            Instance: {session?.instance || "configured IRIS server"}
          </p>
          <ErrorBox error={error} />
          {ready ? (
            <>
              <p>
                Connected as <strong>{session.user}</strong>. This session
                expires after one hour.
              </p>
              <Button icon={IconLogout} onClick={disconnect}>
                Disconnect
              </Button>
            </>
          ) : (
            <form onSubmit={connect}>
              <label className="field">
                Username
                <input name="user" required autoComplete="username" />
              </label>
              <label className="field">
                Password
                <input
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                />
              </label>
              <p className="muted">
                Your credentials are held in server memory for this session.
              </p>
              <div className="modal-actions">
                <Button primary disabled={busy}>
                  {busy ? "Connecting…" : "Connect"}
                </Button>
              </div>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
}
