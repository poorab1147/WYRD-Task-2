import { useEffect, useState } from "react";
import {
  LayoutGrid,
  PhoneCall,
  Palette,
  Layers,
  Users,
  Wallet,
  Briefcase,
  TrendingUp,
  Sun,
  Moon,
} from "lucide-react";
import { APPS, ROLES, CALL_CLIENT, TODAY_ITEMS } from "./data/mockData";
import {
  Button,
  Input,
  Card,
  StatusTag,
  Tabs,
  TableRows,
  Alert,
  EmptyState,
} from "./components/ui";

const APP_ICONS = {
  projects: Layers,
  clients: Users,
  finance: Wallet,
  hiring: Briefcase,
  sales: TrendingUp,
};

export default function App() {
  const [screen, setScreen] = useState("home"); // home | call | ds
  const [role, setRole] = useState("admin"); // admin | editor
  const [theme, setTheme] = useState(() => localStorage.getItem("p2-theme") || "light");
  const [filterApp, setFilterApp] = useState("all");
  const [search, setSearch] = useState("");
  const [dsTab, setDsTab] = useState("components");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("p2-theme", theme);
  }, [theme]);

  const allowedApps = ROLES[role].allowedApps;
  const visibleItems = TODAY_ITEMS.filter(
    (item) =>
      allowedApps.includes(item.app.toLowerCase()) &&
      (filterApp === "all" || item.app.toLowerCase() === filterApp) &&
      item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">OneHome</div>

        <div>
          <div className="nav-label">Views</div>
          <button
            type="button"
            className={`nav-btn ${screen === "home" ? "is-active" : ""}`}
            onClick={() => setScreen("home")}
          >
            <LayoutGrid size={15} /> Home (Today)
          </button>
          <button
            type="button"
            className={`nav-btn ${screen === "call" ? "is-active" : ""}`}
            onClick={() => setScreen("call")}
          >
            <PhoneCall size={15} /> Before client call
          </button>
          <button
            type="button"
            className={`nav-btn ${screen === "ds" ? "is-active" : ""}`}
            onClick={() => setScreen("ds")}
          >
            <Palette size={15} /> Design system
          </button>
        </div>

        <div>
          <div className="nav-label">Apps ({allowedApps.length}/5)</div>
          {APPS.filter((a) => allowedApps.includes(a.id)).map((app) => {
            const Icon = APP_ICONS[app.id];
            return (
              <button
                key={app.id}
                type="button"
                className={`nav-btn ${filterApp === app.id && screen === "home" ? "is-active" : ""}`}
                onClick={() => {
                  setScreen("home");
                  setFilterApp(filterApp === app.id ? "all" : app.id);
                }}
              >
                <Icon size={15} /> {app.label}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: "auto", display: "grid", gap: 8 }}>
          <div className="nav-label">Role navigation</div>
          <select
            className="input"
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setFilterApp("all");
            }}
          >
            <option value="admin">{ROLES.admin.label}</option>
            <option value="editor">{ROLES.editor.label}</option>
          </select>
        </div>
      </aside>

      <main className="main">
        <div className="top-bar">
          <div>
            <div className="muted mono">
              FIVE APPS, ONE HOME · {ROLES[role].label.toUpperCase()}
            </div>
            <h1>
              {screen === "home" && "What needs attention today"}
              {screen === "call" && `Before the call: ${CALL_CLIENT.name}`}
              {screen === "ds" && "Design System"}
            </h1>
          </div>
          <Button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            {theme === "dark" ? "Light" : "Dark"}
          </Button>
        </div>

        {screen === "home" && (
          <div className="stack">
            <Card
              title="Cross-app action queue"
              subtitle="Filtered automatically by your role's navigation scope"
              right={
                <div style={{ width: 240 }}>
                  <Input
                    placeholder="Search tasks…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              }
            >
              {visibleItems.length ? (
                <TableRows
                  columns={["ID", "Module", "Item", "Status"]}
                  rows={visibleItems.map((i) => ({
                    id: i.id,
                    cells: [
                      <span className="mono">{i.id}</span>,
                      i.app,
                      i.title,
                      <StatusTag tone={i.tone}>{i.status}</StatusTag>,
                    ],
                  }))}
                />
              ) : (
                <EmptyState message="No items match this filter." />
              )}
            </Card>
          </div>
        )}

        {screen === "call" && (
          <div className="stack">
            <Card
              title={`${CALL_CLIENT.contact} · Call in ${CALL_CLIENT.callIn}`}
              subtitle={CALL_CLIENT.brand}
              right={<StatusTag tone="warn">Prep required</StatusTag>}
            >
              <div className="client-quote">
                <div className="mono muted" style={{ marginBottom: 4 }}>
                  LAST THING CLIENT SAID ({CALL_CLIENT.lastMessage.channel} ·{" "}
                  {CALL_CLIENT.lastMessage.time})
                </div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>
                  “{CALL_CLIENT.lastMessage.text}”
                </div>
              </div>
            </Card>

            <div className="grid-2">
              <Card
                title="Waiting on client"
                subtitle="External blockers to confirm on the call"
              >
                <TableRows
                  columns={["Item", "Owner"]}
                  rows={CALL_CLIENT.waitingOnClient.map((w) => ({
                    id: w.id,
                    cells: [
                      <>
                        <strong>{w.id}</strong> · {w.title}
                      </>,
                      <StatusTag tone="info">{w.owner}</StatusTag>,
                    ],
                  }))}
                />
              </Card>

              <Card
                title="Waiting on us"
                subtitle="Internal deliverables before we join"
              >
                <TableRows
                  columns={["Item", "Owner"]}
                  rows={CALL_CLIENT.waitingOnUs.map((w) => ({
                    id: w.id,
                    cells: [
                      <>
                        <strong>{w.id}</strong> · {w.title}
                      </>,
                      <StatusTag tone="danger">{w.owner}</StatusTag>,
                    ],
                  }))}
                />
              </Card>
            </div>

            <div className="grid-2">
              <Card title="Projects">
                <p>{CALL_CLIENT.crossAppSummary.projects}</p>
              </Card>
              <Card title="Finance">
                <p>{CALL_CLIENT.crossAppSummary.finance}</p>
              </Card>
              <Card title="Hiring">
                <p>{CALL_CLIENT.crossAppSummary.hiring}</p>
              </Card>
              <Card title="Sales">
                <p>{CALL_CLIENT.crossAppSummary.sales}</p>
              </Card>
            </div>
          </div>
        )}

        {screen === "ds" && (
          <div className="stack">
            <Tabs
              value={dsTab}
              onChange={setDsTab}
              items={[
                { id: "components", label: "8 Components" },
                { id: "tokens", label: "Tokens & Type" },
              ]}
            />
            {dsTab === "components" ? (
              <Card
                title="Core component primitives"
                subtitle="Used exclusively across Home and Client Call"
              >
                <div className="stack">
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      alignItems: "center",
                    }}
                  >
                    <Button variant="primary">Primary Button</Button>
                    <Button>Secondary Button</Button>
                    <StatusTag tone="danger">Overdue</StatusTag>
                    <StatusTag tone="warn">Blocked</StatusTag>
                    <StatusTag tone="ok">Done</StatusTag>
                  </div>
                  <Input placeholder="Text input sample" />
                  <Alert>Alert banner: client call starts in 10 minutes.</Alert>
                  <TableRows
                    columns={["Col A", "Col B"]}
                    rows={[
                      {
                        id: 1,
                        cells: [
                          "Sample row",
                          <StatusTag tone="info">Review</StatusTag>,
                        ],
                      },
                    ]}
                  />
                  <EmptyState message="Empty state sample" />
                </div>
              </Card>
            ) : (
              <Card title="Tokens">
                <div className="grid-3">
                  <div className="card">
                    <div className="mono">--bg</div>
                    <div className="muted">Warm paper / dark slate</div>
                  </div>
                  <div className="card">
                    <div className="mono">Newsreader + Inter</div>
                    <div className="muted">Editorial headings + UI body</div>
                  </div>
                  <div className="card">
                    <div className="mono">4px / 8px / 12px / 16px</div>
                    <div className="muted">Spacing scale</div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}
      </main>
    </div>
  );
}