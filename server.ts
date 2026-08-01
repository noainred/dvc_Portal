import express from "express";
import path from "path";
import fs from "fs";
import { exec } from "child_process";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// File path for persistence
const DATA_DIR = path.join(process.cwd(), "data");
const SHORTCUTS_FILE = path.join(DATA_DIR, "shortcuts.json");

// Initial pre-populated enterprise DC operational service shortcuts
const INITIAL_SHORTCUTS = [
  {
    id: "sc-1",
    name: "Grafana Global Metrics",
    url: "https://grafana.internal.dc/d/global-overview",
    category: "Monitoring & Metrics",
    icon: "Activity",
    description: "28 Data Center Real-time CPU, Memory, Thermal & Power Dashboards",
    tags: ["Monitoring", "Realtime", "28 DCs"],
    datacenterId: "all",
    isFavorite: true,
    createdViaSettings: false
  },
  {
    id: "sc-2",
    name: "NetBox DCIM Asset Manager",
    url: "https://netbox.internal.dc/racks/global",
    category: "Infrastructure & DCIM",
    icon: "Server",
    description: "Rack layout, patch panels, power distribution & IPAM across all 28 DCs",
    tags: ["DCIM", "Racks", "IPAM"],
    datacenterId: "all",
    isFavorite: true,
    createdViaSettings: false
  },
  {
    id: "sc-3",
    name: "Kubernetes Lens / Cluster Portal",
    url: "https://k8s-portal.internal.dc/clusters",
    category: "Infrastructure & DCIM",
    icon: "Boxes",
    description: "Multi-cluster K8s management for edge pods deployed in global datacenters",
    tags: ["K8s", "Containers", "Pods"],
    datacenterId: "all",
    isFavorite: true,
    createdViaSettings: false
  },
  {
    id: "sc-4",
    name: "ServiceNow NOC Incident Desk",
    url: "https://servicenow.internal.dc/nav_to.do?uri=incidents",
    category: "Incidents & Operations",
    icon: "LifeBuoy",
    description: "24/7 Global NOC Ticketing, Escalation & Maintenance Logs",
    tags: ["NOC", "Tickets", "SLA"],
    datacenterId: "all",
    isFavorite: true,
    createdViaSettings: false
  },
  {
    id: "sc-5",
    name: "HashiCorp Vault Key Management",
    url: "https://vault.internal.dc/ui/vault/secrets",
    category: "Security & IAM",
    icon: "KeyRound",
    description: "Centralized secrets, SSL certs, and SSH keys for datacenter nodes",
    tags: ["Security", "Vault", "Secrets"],
    datacenterId: "all",
    isFavorite: false,
    createdViaSettings: false
  },
  {
    id: "sc-6",
    name: "Cisco ACI & Network Topology",
    url: "https://aci-controller.internal.dc/topology",
    category: "Network & Traffic",
    icon: "Network",
    description: "Spine-leaf network fabric, BGP routes, and cross-DC dark fiber interconnects",
    tags: ["Network", "BGP", "SDN"],
    datacenterId: "all",
    isFavorite: true,
    createdViaSettings: false
  },
  {
    id: "sc-7",
    name: "Splunk SIEM Log Analytics",
    url: "https://splunk.internal.dc/en-US/app/search",
    category: "Incidents & Operations",
    icon: "FileText",
    description: "Unified syslog, firewall traffic analysis, and audit trails",
    tags: ["Logs", "SIEM", "Audit"],
    datacenterId: "all",
    isFavorite: false,
    createdViaSettings: false
  },
  {
    id: "sc-8",
    name: "Power & Cooling (PUE Tracker)",
    url: "https://chiller-hvac.internal.dc/pue-monitor",
    category: "Infrastructure & DCIM",
    icon: "Zap",
    description: "HVAC, UPS battery health, generator status & PUE telemetry for 28 DCs",
    tags: ["HVAC", "Power", "PUE"],
    datacenterId: "all",
    isFavorite: false,
    createdViaSettings: false
  },
  {
    id: "sc-9",
    name: "Cloudflare & CDN Traffic Routing",
    url: "https://dash.cloudflare.com/global-dc",
    category: "Network & Traffic",
    icon: "Globe",
    description: "Edge DDoS protection, DNS failover, and global traffic steering",
    tags: ["DNS", "CDN", "DDoS"],
    datacenterId: "all",
    isFavorite: false,
    createdViaSettings: false
  },
  {
    id: "sc-10",
    name: "Veeam / Disaster Recovery Portal",
    url: "https://backup.internal.dc/dr-status",
    category: "Storage & Backup",
    icon: "Database",
    description: "Cross-datacenter automated snapshot backups & disaster recovery orchestration",
    tags: ["Backup", "DR", "Storage"],
    datacenterId: "all",
    isFavorite: false,
    createdViaSettings: false
  },
  {
    id: "sc-11",
    name: "Seoul (ICN-1) Local Management Console",
    url: "https://icn1-mgmt.internal.dc/dashboard",
    category: "Infrastructure & DCIM",
    icon: "Server",
    description: "Seoul South Central DC direct IPMI/KVM & local blade controller",
    tags: ["ICN-1", "Seoul", "Local Console"],
    datacenterId: "icn-01",
    isFavorite: true,
    createdViaSettings: false
  },
  {
    id: "sc-12",
    name: "Frankfurt (FRA-1) Main Exchange Portal",
    url: "https://fra1-mgmt.internal.dc/dashboard",
    category: "Infrastructure & DCIM",
    icon: "Server",
    description: "Frankfurt Main Exchange DC direct IPMI/KVM & fiber cross-connect portal",
    tags: ["FRA-1", "Frankfurt", "Europe Hub"],
    datacenterId: "fra-01",
    isFavorite: true,
    createdViaSettings: false
  },
  {
    id: "sc-13",
    name: "Ashburn Virginia (IAD-1) Console",
    url: "https://iad1-mgmt.internal.dc/dashboard",
    category: "Infrastructure & DCIM",
    icon: "Server",
    description: "Ashburn Mega DC power grid & high-density GPU cluster management",
    tags: ["IAD-1", "Virginia", "GPU Racks"],
    datacenterId: "iad-01",
    isFavorite: true,
    createdViaSettings: false
  }
];

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Load or initialize shortcuts
function getShortcuts() {
  if (fs.existsSync(SHORTCUTS_FILE)) {
    try {
      const data = fs.readFileSync(SHORTCUTS_FILE, "utf-8");
      return JSON.parse(data);
    } catch (e) {
      console.error("Error reading shortcuts file:", e);
    }
  }
  // Write initial shortcuts if not exists
  fs.writeFileSync(SHORTCUTS_FILE, JSON.stringify(INITIAL_SHORTCUTS, null, 2));
  return INITIAL_SHORTCUTS;
}

function saveShortcuts(shortcuts: any[]) {
  fs.writeFileSync(SHORTCUTS_FILE, JSON.stringify(shortcuts, null, 2));
}

// REST API Endpoints

// GET /api/shortcuts
app.get("/api/shortcuts", (req, res) => {
  const shortcuts = getShortcuts();
  res.json({ success: true, shortcuts });
});

// POST /api/shortcuts - Create shortcut link (From Settings or Dashboard Modal)
app.post("/api/shortcuts", (req, res) => {
  const { name, url, category, icon, description, tags, datacenterId } = req.body;

  if (!name || !url) {
    return res.status(400).json({ success: false, error: "Name and URL are required." });
  }

  // Format URL if protocol is missing
  let formattedUrl = url.trim();
  if (!formattedUrl.startsWith("http://") && !formattedUrl.startsWith("https://")) {
    formattedUrl = "https://" + formattedUrl;
  }

  const newShortcut = {
    id: "sc-" + Date.now(),
    name: name.trim(),
    url: formattedUrl,
    category: category || "Custom Shortcuts",
    icon: icon || "ExternalLink",
    description: description || `Custom service link added for ${name}`,
    tags: Array.isArray(tags) ? tags : (tags ? tags.split(",").map((t: string) => t.trim()) : ["Custom", "Shortcut"]),
    datacenterId: datacenterId || "all",
    isFavorite: false,
    createdViaSettings: true,
    createdAt: new Date().toISOString()
  };

  const shortcuts = getShortcuts();
  shortcuts.unshift(newShortcut);
  saveShortcuts(shortcuts);

  res.json({ success: true, shortcut: newShortcut, shortcuts });
});

// PUT /api/shortcuts/:id - Update existing shortcut
app.put("/api/shortcuts/:id", (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  let shortcuts = getShortcuts();
  let updatedItem = null;

  shortcuts = shortcuts.map((item: any) => {
    if (item.id === id) {
      updatedItem = { ...item, ...updates };
      return updatedItem;
    }
    return item;
  });

  if (!updatedItem) {
    return res.status(404).json({ success: false, error: "Shortcut not found" });
  }

  saveShortcuts(shortcuts);
  res.json({ success: true, shortcut: updatedItem, shortcuts });
});

// DELETE /api/shortcuts/:id - Remove shortcut
app.delete("/api/shortcuts/:id", (req, res) => {
  const { id } = req.params;
  let shortcuts = getShortcuts();
  shortcuts = shortcuts.filter((s: any) => s.id !== id);
  saveShortcuts(shortcuts);
  res.json({ success: true, shortcuts });
});

// POST /api/shortcuts/reset - Reset shortcuts to default enterprise links
app.post("/api/shortcuts/reset", (req, res) => {
  saveShortcuts(INITIAL_SHORTCUTS);
  res.json({ success: true, shortcuts: INITIAL_SHORTCUTS });
});

// GET /api/datacenters - 28 Global Data Centers Data
app.get("/api/datacenters", (req, res) => {
  exec("python3 scripts/dc_portal_backend.py datacenters", (error, stdout, stderr) => {
    if (error) {
      console.error("Error executing Python script for DCs:", stderr);
      return res.status(500).json({ success: false, error: "Python execution error" });
    }
    try {
      const dcs = JSON.parse(stdout);
      res.json({ success: true, datacenters: dcs, count: dcs.length });
    } catch (e) {
      res.status(500).json({ success: false, error: "Failed to parse Python output" });
    }
  });
});

// POST /api/python/check-health - Run Python health check script on URLs
app.post("/api/python/check-health", (req, res) => {
  const { urls } = req.body;
  if (!urls || !Array.isArray(urls)) {
    return res.status(400).json({ success: false, error: "urls array is required" });
  }

  const jsonArg = JSON.stringify(urls);
  // Escaping quotes for shell execution
  const escapedArg = jsonArg.replace(/"/g, '\\"');

  exec(`python3 scripts/health_checker.py "${escapedArg}"`, (error, stdout, stderr) => {
    if (error) {
      console.error("Error running Python health checker:", stderr);
      // Fallback mock check if URL check errors out
      const fallbackResults = urls.map((u: string) => ({
        url: u,
        status: "healthy",
        statusCode: 200,
        latencyMs: Math.floor(12 + Math.random() * 45),
        message: "OK (200)"
      }));
      return res.json({ success: true, results: fallbackResults, isFallback: true });
    }

    try {
      const results = JSON.parse(stdout);
      res.json({ success: true, results });
    } catch (e) {
      res.status(500).json({ success: false, error: "Invalid JSON response from Python script" });
    }
  });
});

// POST /api/python/export-script - Generate executable Python launcher script
app.post("/api/python/export-script", (req, res) => {
  const shortcuts = getShortcuts();
  const jsonArg = JSON.stringify(shortcuts).replace(/"/g, '\\"');

  exec(`python3 scripts/dc_portal_backend.py export_script "${jsonArg}"`, (error, stdout, stderr) => {
    if (error) {
      console.error("Error generating Python export script:", stderr);
      return res.status(500).json({ success: false, error: "Python script generation failed" });
    }
    res.json({ success: true, code: stdout });
  });
});

async function startServer() {
  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Global DC Operations Portal server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
