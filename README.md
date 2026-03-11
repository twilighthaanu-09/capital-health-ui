# Capital Health — AI Agent Platform

A React + Vite frontend for managing AI agents across departments in a healthcare organization.

---

## 📋 What's Inside

| Page | What it does |
|------|-------------|
| **Agent Registry** | Lists all agents, filter by dept/status, click to open drawer |
| **Agent Drawer** | 8-tab detail view: Overview, Identity, Skills, Knowledge, Routing, Guardrails, Deployment, Access |
| **Skills Library** | Reusable agent capabilities, 5-section spec viewer + editor |
| **Knowledge Base** | Content sources sync status + IT Runbooks with 6-section template |
| **Access & Permissions** | User → agent access mapping |
| **Analytics** | Platform-wide metrics, top issues, expansion roadmap |
| **Platform Settings** | Azure infrastructure config (OpenAI, AI Search, HIPAA, Auth, etc.) |

---

## 🚀 Run Locally (No Backend Needed)

This is a **pure frontend app** — no database, no server. All data is hardcoded in `src/data/constants.js`.

### Prerequisites
- Node.js 18+
- npm

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

App opens at **http://localhost:5173**

### Build for Production

```bash
npm run build
# Output goes to /dist — deploy to any static host (Netlify, Vercel, Azure Static Web Apps, etc.)
```

---

## 🗂️ Project Structure

```
capital-health-ui/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite config
├── package.json
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # App shell + top nav
    ├── data/
    │   └── constants.js        # ALL data: agents, skills, runbooks, KB, users
    ├── components/
    │   ├── Atoms.jsx           # Shared UI atoms: Btn, Lbl, TxtInput, StatusPill, etc.
    │   └── AgentDrawer.jsx     # 8-tab agent detail drawer
    └── pages/
        ├── Registry.jsx        # Agent Registry page
        ├── SkillsLibrary.jsx   # Skills Library + SkillDetail + SkillEditor
        ├── KnowledgeBase.jsx   # KB Sources + Runbooks + RunbookDetail + RunbookEditor
        └── OtherPages.jsx      # AccessControl, Analytics, PlatformSettings
```

---

## 🎨 Design System

| Element | Value |
|---------|-------|
| Primary blue | `#1d52d9` |
| Background | `#f7f8fa` |
| Card | `#ffffff` |
| Font (headings) | Syne (Google Fonts) |
| Font (body) | DM Sans (Google Fonts) |
| Font (code/labels) | DM Mono (Google Fonts) |

---

## 🔧 Customizing Data

All agents, skills, runbooks, and users live in **`src/data/constants.js`**.

To add a new agent:
```js
// In src/data/constants.js, add to the AGENTS array:
{
  id: "AGT-004",
  name: "Finance Q&A",
  dept: "finance",
  icon: "💳",
  status: "development",
  health: "building",
  agentType: "read-only",
  // ... (follow the pattern of existing agents)
}
```

---

## 📦 Tech Stack

- **React 18** — UI
- **Vite 5** — Dev server + build tool
- **Google Fonts** — Syne, DM Sans, DM Mono
- No other dependencies — pure React with inline styles

---

## 🚢 Deploy

### Netlify / Vercel
```bash
npm run build
# Drop the /dist folder into Netlify UI, or connect your repo
```

### Azure Static Web Apps
```bash
npm run build
az staticwebapp create --name capital-health-ui --source ./dist
```

---

Built for Capital Health · Pure frontend · No backend required
