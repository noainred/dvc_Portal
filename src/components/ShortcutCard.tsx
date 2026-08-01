import React from "react";
import { ServiceShortcut } from "../types";
import { IconRenderer } from "./IconRenderer";
import {
  ExternalLink,
  Star,
  Trash2,
  Edit3,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Globe,
  Tag
} from "lucide-react";

interface ShortcutCardProps {
  shortcut: ServiceShortcut;
  onLaunch: (shortcut: ServiceShortcut) => void;
  onToggleFavorite: (id: string) => void;
  onEdit: (shortcut: ServiceShortcut) => void;
  onDelete: (id: string) => void;
}

export const ShortcutCard: React.FC<ShortcutCardProps> = ({
  shortcut,
  onLaunch,
  onToggleFavorite,
  onEdit,
  onDelete
}) => {
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "Monitoring & Metrics":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Infrastructure & DCIM":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "Network & Traffic":
        return "bg-cyan-500/10 text-cyan-400 border-cyan-500/20";
      case "Security & IAM":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "Incidents & Operations":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "Storage & Backup":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      default:
        return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
    }
  };

  return (
    <div className="group relative bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 shadow-lg hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-200 flex flex-col justify-between">
      
      {/* Top Header Row */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 text-blue-400 group-hover:text-blue-300 group-hover:bg-blue-600/10 group-hover:border-blue-500/30 transition-all">
              <IconRenderer name={shortcut.icon} className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getCategoryColor(shortcut.category)}`}>
                  {shortcut.category}
                </span>
                {shortcut.createdViaSettings && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    사용자 추가
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-blue-300 transition-colors mt-1">
                {shortcut.name}
              </h3>
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => onToggleFavorite(shortcut.id)}
              className={`p-1.5 rounded-lg transition-colors ${
                shortcut.isFavorite
                  ? "text-amber-400 bg-amber-500/10 hover:bg-amber-500/20"
                  : "text-slate-500 hover:text-slate-300 hover:bg-slate-800"
              }`}
              title={shortcut.isFavorite ? "즐겨찾기 해제" : "즐겨찾기 등록"}
            >
              <Star className="w-4 h-4 fill-current" />
            </button>
            <button
              onClick={() => onEdit(shortcut)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-colors"
              title="수정"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(shortcut.id)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              title="삭제"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-400 line-clamp-2 mb-3 leading-relaxed">
          {shortcut.description}
        </p>

        {/* Tags */}
        <div className="flex items-center gap-1.5 flex-wrap mb-4">
          {shortcut.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 bg-slate-950/80 border border-slate-800 rounded-md text-[10px] text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Footer Row */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] text-slate-400 truncate max-w-[60%]">
          <Globe className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span className="truncate font-mono text-[10px] text-slate-400">
            {shortcut.url.replace(/^https?:\/\//, "")}
          </span>
        </div>

        {/* Launch Button */}
        <button
          onClick={() => onLaunch(shortcut)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600/90 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold shadow-md shadow-blue-600/20 transition-all hover:translate-x-0.5 active:scale-95 shrink-0"
        >
          <span>바로가기</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
