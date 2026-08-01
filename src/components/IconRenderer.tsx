import React from "react";
import * as Icons from "lucide-react";

interface IconRendererProps {
  name: string;
  className?: string;
  size?: number;
}

export const IconRenderer: React.FC<IconRendererProps> = ({
  name,
  className = "w-5 h-5",
  size
}) => {
  // @ts-ignore
  const IconComponent = Icons[name] || Icons.ExternalLink;
  return <IconComponent className={className} size={size} />;
};

export const AVAILABLE_ICONS = [
  "Activity",
  "Server",
  "Boxes",
  "LifeBuoy",
  "KeyRound",
  "Network",
  "FileText",
  "Zap",
  "Globe",
  "Database",
  "ExternalLink",
  "Shield",
  "Cpu",
  "Terminal",
  "Sliders",
  "Layers",
  "Lock",
  "Monitor",
  "Cloud",
  "Workflow",
  "HardDrive",
  "BarChart3",
  "Radio",
  "Gauge",
  "FolderGit2"
];
