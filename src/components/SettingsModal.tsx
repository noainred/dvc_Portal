import React, { useState } from "react";
import { ServiceShortcut } from "../types";
import { IconRenderer, AVAILABLE_ICONS } from "./IconRenderer";
import {
  Settings,
  X,
  Plus,
  Trash2,
  Edit2,
  RotateCcw,
  Globe,
  Terminal,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
  Download,
  Copy
} from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  shortcuts: ServiceShortcut[];
  onAddShortcut: (shortcut: Omit<ServiceShortcut, "id">) => void;
  onDeleteShortcut: (id: string) => void;
  onResetShortcuts: () => void;
  onExportPython: () => void;
  pythonScript: string;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  shortcuts,
  onAddShortcut,
  onDeleteShortcut,
  onResetShortcuts,
  onExportPython,
  pythonScript
}) => {
  if (!isOpen) return null;

  // Settings form state
  const [quickName, setQuickName] = useState("");
  const [quickUrl, setQuickUrl] = useState("");
  const [quickCategory, setQuickCategory] = useState("Custom Shortcuts");
  const [quickIcon, setQuickIcon] = useState("ExternalLink");
  const [quickDesc, setQuickDesc] = useState("");

  const [activeSettingsTab, setActiveSettingsTab] = useState<"add" | "manage" | "python">("add");
  const [copied, setCopied] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickUrl.trim()) return;

    let formattedUrl = quickUrl.trim();
    if (!formattedUrl.startsWith("http://") && !formattedUrl.startsWith("https://")) {
      formattedUrl = "https://" + formattedUrl;
    }

    onAddShortcut({
      name: quickName.trim(),
      url: formattedUrl,
      category: quickCategory,
      icon: quickIcon,
      description: quickDesc.trim() || `${quickName.trim()} 설정 등록 서비스`,
      tags: ["Settings", "Shortcut"],
      createdViaSettings: true,
      datacenterId: "all",
      isFavorite: true
    });

    setSuccessMsg(`"${quickName}" 바로가기 링크가 대시보드에 추가되었습니다!`);
    setQuickName("");
    setQuickUrl("");
    setQuickDesc("");

    setTimeout(() => {
      setSuccessMsg("");
    }, 3500);
  };

  const handleCopyPythonCode = () => {
    navigator.clipboard.writeText(pythonScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">포탈 바로가기 설정 및 관리</h2>
              <p className="text-xs text-slate-400">
                이름과 URL을 입력하여 대시보드에 바로가기 링크 생성
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-100 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation in Settings */}
        <div className="flex items-center gap-2 px-6 py-2.5 bg-slate-950/60 border-b border-slate-800 shrink-0 text-xs font-medium">
          <button
            onClick={() => setActiveSettingsTab("add")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-all ${
              activeSettingsTab === "add"
                ? "bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            }`}
          >
            <Plus className="w-4 h-4" />
            바로가기 링크 추가 (이름 & URL)
          </button>

          <button
            onClick={() => setActiveSettingsTab("manage")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-all ${
              activeSettingsTab === "manage"
                ? "bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
            }`}
          >
            <Layers className="w-4 h-4" />
            등록된 링크 목록 ({shortcuts.length})
          </button>

          <button
            onClick={() => {
              setActiveSettingsTab("python");
              onExportPython();
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-all ${
              activeSettingsTab === "python"
                ? "bg-amber-600 text-white font-semibold shadow-md shadow-amber-600/30"
                : "text-slate-400 hover:text-amber-400 hover:bg-slate-800"
            }`}
          >
            <Terminal className="w-4 h-4 text-amber-400" />
            Python 스크립트 출력
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: ADD SHORTCUT FORM (핵심 요구사항) */}
          {activeSettingsTab === "add" && (
            <div className="space-y-5">
              
              {/* Info banner */}
              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-blue-200">사용자 지정 바로가기 링크 생성</p>
                  <p className="mt-0.5 text-slate-300">
                    아래에 서비스 <strong>이름</strong>과 <strong>URL</strong>을 입력하면, 대시보드에 즉시 해당 바로가기 카드가 생성되어 글로벌 포탈에서 언제든지 접속하실 수 있습니다.
                  </p>
                </div>
              </div>

              {successMsg && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <form onSubmit={handleQuickSubmit} className="p-5 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-4">
                
                {/* Name Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    서비스 이름 (Name) <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="예: 서울 DC 쿠버네티스 대시보드, Grafana Europe, NetBox..."
                    className="w-full px-4 py-2.5 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* URL Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    서비스 URL <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={quickUrl}
                      onChange={(e) => setQuickUrl(e.target.value)}
                      placeholder="https://grafana.internal.dc/my-dashboard"
                      className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Category & Icon */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">카테고리 분류</label>
                    <select
                      value={quickCategory}
                      onChange={(e) => setQuickCategory(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Custom Shortcuts">커스텀 바로가기</option>
                      <option value="Monitoring & Metrics">모니터링 & 메트릭</option>
                      <option value="Infrastructure & DCIM">인프라 & DCIM</option>
                      <option value="Network & Traffic">네트워크 & 트래픽</option>
                      <option value="Security & IAM">보안 & IAM</option>
                      <option value="Incidents & Operations">장애 & 운영</option>
                      <option value="Storage & Backup">스토리지 & 백업</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">아이콘</label>
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-blue-400">
                        <IconRenderer name={quickIcon} className="w-4 h-4" />
                      </div>
                      <select
                        value={quickIcon}
                        onChange={(e) => setQuickIcon(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {AVAILABLE_ICONS.map((ic) => (
                          <option key={ic} value={ic}>
                            {ic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Description optional */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">설명 (선택사항)</label>
                  <input
                    type="text"
                    value={quickDesc}
                    onChange={(e) => setQuickDesc(e.target.value)}
                    placeholder="28개 데이터센터 운영 관리를 위한 바로가기 모듈"
                    className="w-full px-3.5 py-2 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-2.5 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>대시보드에 바로가기 생성 및 등록</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: MANAGE LIST OF SHORTCUTS */}
          {activeSettingsTab === "manage" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  총 <strong className="text-slate-100">{shortcuts.length}개</strong>의 서비스 바로가기가 등록되어 있습니다.
                </span>
                <button
                  onClick={onResetShortcuts}
                  className="px-3 py-1.5 text-xs text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>기본 항목으로 초기화</span>
                </button>
              </div>

              <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-1">
                {shortcuts.map((sc) => (
                  <div
                    key={sc.id}
                    className="p-3 bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 rounded-xl flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-2 bg-slate-900 rounded-lg text-blue-400 shrink-0">
                        <IconRenderer name={sc.icon} className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-200 truncate">{sc.name}</span>
                          <span className="px-1.5 py-0.2 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400 shrink-0">
                            {sc.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-mono truncate">{sc.url}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <a
                        href={sc.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-slate-400 hover:text-blue-400 rounded-lg hover:bg-slate-900 transition-colors"
                        title="바로 이동"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => onDeleteShortcut(sc.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors"
                        title="삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PYTHON SCRIPT EXPORT */}
          {activeSettingsTab === "python" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-semibold flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-amber-400" />
                  파이썬 자동화 스크립트 코드 (`dc_portal_launcher.py`)
                </span>
                <button
                  onClick={handleCopyPythonCode}
                  className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "복사됨!" : "파이썬 코드 복사"}</span>
                </button>
              </div>

              <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-4 max-h-[350px] overflow-y-auto">
                <pre className="text-xs font-mono text-emerald-400 leading-relaxed whitespace-pre-wrap">
                  {pythonScript || "# 파이썬 스크립트를 생성하는 중..."}
                </pre>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0 text-xs">
          <span className="text-slate-500">
            글로벌 28개 데이터센터 운영 포탈 설정 모듈 (Python Backend Supported)
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl transition-colors"
          >
            닫기
          </button>
        </div>

      </div>
    </div>
  );
};
