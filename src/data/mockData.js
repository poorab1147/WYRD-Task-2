export const APPS = [
  { id: "projects", label: "Projects" },
  { id: "clients", label: "Clients" },
  { id: "finance", label: "Finance" },
  { id: "hiring", label: "Hiring" },
  { id: "sales", label: "Sales" },
];

export const ROLES = {
  admin: { label: "Producer (All 5 apps)", allowedApps: ["projects", "clients", "finance", "hiring", "sales"] },
  editor: { label: "Editor (Projects & Clients)", allowedApps: ["projects", "clients"] },
};

export const CALL_CLIENT = {
  name: "Sunrise Foods",
  brand: "Sunrise Chai & Oats",
  callIn: "10 min",
  contact: "Meera Nair · VP Brand",
  lastMessage: {
    channel: "WhatsApp",
    time: "Today, 09:42",
    text: "Skip the studio reshoot for Chai — just approve the 30s cut if the VO levels are fixed, and send the revised invoice.",
  },
  waitingOnClient: [
    { id: "PRJ-14", app: "Projects", title: "Sign off Sunrise Oats launch storyboard v2", owner: "Meera Nair" },
    { id: "FIN-09", app: "Finance", title: "Approve SOW addendum (+₹1.8L rush fee)", owner: "Accounts Payable" },
  ],
  waitingOnUs: [
    { id: "PRJ-11", app: "Projects", title: "Upload final 30s Chai sound mix", owner: "Pranav Shah (Late 2d)" },
    { id: "FIN-07", app: "Finance", title: "Re-issue INV-204 with GSTIN", owner: "Riya Menon" },
  ],
  crossAppSummary: {
    projects: "2 active deliverables · 1 blocked on VO sign-off",
    finance: "₹4.2L open · INV-204 is 6d overdue",
    hiring: "1 role tied to account: Senior Motion Editor (final round)",
    sales: "Q1 renewal at 80% · Upsell deck due Friday",
  },
};

export const TODAY_ITEMS = [
  { id: "FIN-07", app: "Finance", title: "Re-issue overdue invoice INV-204 (Sunrise Foods)", status: "overdue", tone: "danger" },
  { id: "PRJ-11", app: "Projects", title: "Deliver Chai 30s final mix before client call", status: "due today", tone: "warn" },
  { id: "HIR-03", app: "Hiring", title: "Confirm Motion Editor portfolio panel at 2 PM", status: "action needed", tone: "info" },
  { id: "SLS-05", app: "Sales", title: "Send Kestrel EV retainer renewal draft", status: "waiting on us", tone: "warn" },
  { id: "CLI-02", app: "Clients", title: "Log Bloom Glow feedback from email thread", status: "done", tone: "ok" },
];