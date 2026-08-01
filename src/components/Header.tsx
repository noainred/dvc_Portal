import React from "react";
import {
  Server,
  Plus,
  Settings,
  Terminal,
  Search,
  Globe,
  RefreshCw,
  ShieldCheck,
  Zap,
  LayoutGrid,
  MapPin,
  CheckCircle2
} from "lucide-react";

interface HeaderProps {
  activeTab: "dashboard" | "datacenters" | "python" | "settings";
  setActiveTab: (tab: "dashboard" | "datacenters" | "python" | "settings") => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenAddModal: () => void;
  onOpenSettingsModal: () => void;
  totalShortcuts: number;
  totalDCs: number;
  onRefreshHealth: () => void;
  isTestingHealth: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onOpenAddModal,
  onOpenSettingsModal,
  totalShortcuts,
  totalDCs,
  onRefreshHealth,
  isTestingHealth
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Portal Title */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative">
              <div className="p-2.5 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg shadow-blue-500/20 border border-blue-400/30">
                <Server className="w-6 h-6 text-white" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
                  글로벌 데이터센터 통합 포탈
                </h1>
                <span className="px-2 py-0.5 text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full flex items-center gap-1">
                  <Globe className="w-3 h-3" /> {totalDCs}개 DC
                </span>
              </div>
              <p className="text-xs text-slate-400">Global Datacenter Operations & Services Hub</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "dashboard"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              서비스 바로가기
              <span className="ml-1 px-1.5 py-0.2 bg-slate-900/80 rounded-md text-[10px] text-slate-300">
                {totalShortcuts}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("datacenters")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "datacenters"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              <MapPin className="w-4 h-4" />
              28개 센터 현황
            </button>

            <button
              onClick={() => setActiveTab("python")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "python"
                  ? "bg-amber-600 text-white shadow-md shadow-amber-600/30 font-semibold"
                  : "text-slate-400 hover:text-amber-400 hover:bg-slate-800/60"
              }`}
            >
              <Terminal className="w-4 h-4 text-amber-400" />
              Python 자동화
            </button>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-2.5">
            {/* Search Input */}
            <div className="relative hidden lg:block w-56">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="서비스/URL 검색..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950/80 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Python Health Refresh Button */}
            <button
              onClick={onRefreshHealth}
              disabled={isTestingHealth}
              title="Python 스크립트로 전체 링크 상태 점검"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/80 rounded-lg transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isTestingHealth ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">링크 점검</span>
            </button>

            {/* Add Shortcut Button (핵심 기능) */}
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg shadow-md shadow-blue-600/20 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">바로가기 추가</span>
            </button>

            {/* Settings Button (핵심 요구사항: 설정 페이지/모달) */}
            <button
              onClick={onOpenSettingsModal}
              title="포탈 및 링크 설정"
              className={`p-2 rounded-lg border transition-all ${
                activeTab === "settings"
                  ? "bg-blue-600/20 border-blue-500 text-blue-400"
                  : "bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-300"
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Tab bar */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-slate-800/80 gap-1 text-xs">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex-1 py-1.5 text-center rounded-md ${
              activeTab === "dashboard" ? "bg-blue-600 text-white font-semibold" : "text-slate-400"
            }`}
          >
            대시보드 ({totalShortcuts})
          </button>
          <button
            onClick={() => setActiveTab("datacenters")}
            className={`flex-1 py-1.5 text-center rounded-md ${
              activeTab === "datacenters" ? "bg-blue-600 text-white font-semibold" : "text-slate-400"
            }`}
          >
            28개 DC 현황
          </button>
          <button
            onClick={() => setActiveTab("python")}
            className={`flex-1 py-1.5 text-center rounded-md ${
              activeTab === "python" ? "bg-amber-600 text-white font-semibold" : "text-slate-400"
            }`}
          >
            Python 도구
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex-1 py-1.5 text-center rounded-md ${
              activeTab === "settings" ? "bg-blue-600 text-white font-semibold" : "text-slate-400"
            }`}
          >
            설정
          </button>
        </div>
      </div>
    </header>
  );
};
