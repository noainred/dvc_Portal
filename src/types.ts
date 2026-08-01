export type Region = "ALL" | "APAC" | "EMEA" | "AMER" | "LATAM";

export type Category =
  | "ALL"
  | "Monitoring & Metrics"
  | "Infrastructure & DCIM"
  | "Network & Traffic"
  | "Security & IAM"
  | "Incidents & Operations"
  | "Storage & Backup"
  | "Custom Shortcuts";

export interface ServiceShortcut {
  id: string;
  name: string;
  url: string;
  category: string;
  icon: string;
  description: string;
  tags: string[];
  datacenterId?: string; // "all" or specific DC ID like "icn-01"
  isFavorite?: boolean;
  createdViaSettings?: boolean;
  createdAt?: string;
  lastTestedStatus?: "healthy" | "warning" | "unreachable" | "untested";
  latencyMs?: number;
}

export interface DataCenter {
  id: string;
  code: string;
  name: string;
  city: string;
  country: string;
  region: Region;
  pue: number;
  racks: number;
  status: "operational" | "degraded" | "maintenance";
  lat: number;
  lng: number;
  primarySubnet?: string;
  connectedPortalsCount?: number;
}

export interface HealthCheckResult {
  url: string;
  status: "healthy" | "warning" | "unreachable" | "error";
  statusCode: number;
  latencyMs: number;
  message: string;
}

export interface PythonExportState {
  code: string;
  loading: boolean;
  error?: string;
}
