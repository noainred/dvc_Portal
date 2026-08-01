import React, { useState } from "react";
import { DataCenter, Region, ServiceShortcut } from "../types";
import {
  Server,
  Globe,
  Activity,
  Zap,
  MapPin,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Search
} from "lucide-react";

interface GlobalMapAndDCsProps {
  datacenters: DataCenter[];
  shortcuts: ServiceShortcut[];
  onLaunchShortcut: (shortcut: ServiceShortcut) => void;
}

export const GlobalMapAndDCs: React.FC<GlobalMapAndDCsProps> = ({
  datacenters,
  shortcuts,
  onLaunchShortcut
}) => {
  const [selectedRegion, setSelectedRegion] = useState<Region>("ALL");
  const [dcSearch, setDcSearch] = useState("");
  const [selectedDc, setSelectedDc] = useState<DataCenter | null>(datacenters[0] || null);

  const filteredDcs = datacenters.filter((dc) => {
    const matchesRegion = selectedRegion === "ALL" || dc.region === selectedRegion;
    const matchesSearch =
      dc.name.toLowerCase().includes(dcSearch.toLowerCase()) ||
      dc.city.toLowerCase().includes(dcSearch.toLowerCase()) ||
      dc.country.toLowerCase().includes(dcSearch.toLowerCase()) ||
      dc.code.toLowerCase().includes(dcSearch.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const getRegionCount = (r: Region) => {
    if (r === "ALL") return datacenters.length;
    return datacenters.filter((d) => d.region === r).length;
  };

  // Calculate global summary metrics
  const totalRacks = datacenters.reduce((acc, d) => acc + d.racks, 0);
  const avgPue = (datacenters.reduce((acc, d) => acc + d.pue, 0) / (datacenters.length || 1)).toFixed(2);

  // Shortcuts specifically assigned to selected DC or global
  const dcShortcuts = shortcuts.filter(
    (s) => s.datacenterId === "all" || (selectedDc && s.datacenterId === selectedDc.id)
  );

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Stats Overview */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-slate-800 rounded-3xl shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <Globe className="w-4 h-4" />
              <span>Global Data Center Network (28 DCs)</span>
            </div>
            <h2 className="text-xl font-extrabold text-white">전 세계 28개 데이터센터 운영 현황</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              아시아태평양(APAC), 유럽/중동/아프리카(EMEA), 북미(AMER), 남미(LATAM) 전역에 분포된 데이터센터와 연동된 운영 서비스를 모니터링합니다.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl text-center">
              <div className="text-[10px] text-slate-400 font-medium">운영 데이터센터</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">28 / 28</div>
              <div className="text-[10px] text-emerald-500/80">100% 정상 가동중</div>
            </div>

            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl text-center">
              <div className="text-[10px] text-slate-400 font-medium">평균 PUE 에너지</div>
              <div className="text-lg font-bold text-blue-400 mt-0.5">{avgPue}</div>
              <div className="text-[10px] text-blue-400/80">고효율 친환경 센터</div>
            </div>

            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl text-center">
              <div className="text-[10px] text-slate-400 font-medium">총 운용 랙 (Racks)</div>
              <div className="text-lg font-bold text-indigo-400 mt-0.5">{totalRacks.toLocaleString()}</div>
              <div className="text-[10px] text-indigo-400/80">서버 랙 공간</div>
            </div>

            <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-2xl text-center">
              <div className="text-[10px] text-slate-400 font-medium">연동 서비스 링크</div>
              <div className="text-lg font-bold text-amber-400 mt-0.5">{shortcuts.length}개</div>
              <div className="text-[10px] text-amber-400/80">통합 포탈 연결</div>
            </div>
          </div>
        </div>
      </div>

      {/* Region Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/80 p-2.5 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-1.5 flex-wrap w-full sm:w-auto">
          {(["ALL", "APAC", "EMEA", "AMER", "LATAM"] as Region[]).map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedRegion === region
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "bg-slate-950/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              {region === "ALL" ? "전체 (All 28)" : `${region} (${getRegionCount(region)})`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
          <input
            type="text"
            value={dcSearch}
            onChange={(e) => setDcSearch(e.target.value)}
            placeholder="데이터센터 도시/코드 검색..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Main Grid & Selected DC Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Data Centers Grid (2 Cols) */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[620px] overflow-y-auto pr-1">
          {filteredDcs.map((dc) => {
            const isSelected = selectedDc?.id === dc.id;
            return (
              <div
                key={dc.id}
                onClick={() => setSelectedDc(dc)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? "bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/30 shadow-lg shadow-blue-500/10"
                    : "bg-slate-900/90 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 font-mono text-xs font-bold border border-blue-500/20">
                      {dc.code}
                    </span>
                    <span className="text-xs font-bold text-slate-100">{dc.city}</span>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" /> Operational
                  </span>
                </div>

                <h4 className="text-xs text-slate-300 font-semibold truncate mb-3">{dc.name}</h4>

                <div className="grid grid-cols-3 gap-2 text-[10px] pt-2 border-t border-slate-800/80 text-slate-400">
                  <div>
                    <span className="text-slate-500 block">지역</span>
                    <span className="font-semibold text-slate-200">{dc.region}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">PUE 지수</span>
                    <span className="font-semibold text-emerald-400">{dc.pue}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">랙 수</span>
                    <span className="font-semibold text-slate-200">{dc.racks}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected DC Deep Dive & Associated Service Shortcuts */}
        {selectedDc && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
                    <Server className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-100">{selectedDc.name}</h3>
                    <p className="text-xs text-slate-400">{selectedDc.city}, {selectedDc.country}</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-mono font-bold">
                  {selectedDc.code}
                </span>
              </div>

              {/* DC Detailed Specs */}
              <div className="space-y-3 mb-5">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-500">주요 서브넷 IP</span>
                    <span className="font-mono text-blue-400">{selectedDc.primarySubnet}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-500">위도/경도</span>
                    <span className="font-mono text-slate-300">{selectedDc.lat}, {selectedDc.lng}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-500">전력 효율 (PUE)</span>
                    <span className="font-semibold text-emerald-400">{selectedDc.pue} (Very High)</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-500">총 서버 랙 용량</span>
                    <span className="font-semibold text-slate-200">{selectedDc.racks} Racks</span>
                  </div>
                </div>
              </div>

              {/* Connected Services Shortcuts for this DC */}
              <div>
                <h4 className="text-xs font-bold text-slate-200 mb-2.5 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-blue-400" />
                  <span>연관 운영 서비스 바로가기 ({dcShortcuts.length})</span>
                </h4>

                <div className="space-y-2 max-h-[260px] overflow-y-auto">
                  {dcShortcuts.length === 0 ? (
                    <div className="text-center py-6 text-xs text-slate-500">
                      연결된 전용 서비스 바로가기가 없습니다.
                    </div>
                  ) : (
                    dcShortcuts.map((sc) => (
                      <div
                        key={sc.id}
                        className="p-2.5 bg-slate-950 border border-slate-800 hover:border-blue-500/40 rounded-xl flex items-center justify-between text-xs transition-all"
                      >
                        <div className="truncate pr-2">
                          <p className="font-semibold text-slate-200 truncate">{sc.name}</p>
                          <p className="text-[10px] text-slate-500 truncate">{sc.category}</p>
                        </div>
                        <button
                          onClick={() => onLaunchShortcut(sc)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-[11px] font-semibold flex items-center gap-1 shrink-0"
                        >
                          <span>이동</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl text-[11px] text-slate-400 border border-slate-800 text-center">
              28개 센터 통합 모니터링 시스템 연결 상태 정상
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
