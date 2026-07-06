import React, { useState } from "react";
import { usePlatform } from "../context/PlatformContext";
import { EvidenceType, Evidence } from "../types";
import { 
  FileLock2, 
  Search, 
  SlidersHorizontal, 
  Download, 
  MapPin, 
  Smartphone, 
  User, 
  ShieldCheck, 
  Eye, 
  Binary, 
  Database,
  Tag,
  Clock,
  HardDriveDownload,
  AlertTriangle,
  FileCode,
  FileText,
  Image as ImageIcon
} from "lucide-react";

export const RepositoryScreen: React.FC = () => {
  const { evidenceList, setSelectedEvidenceId, setCurrentView, isDarkMode } = usePlatform();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>("ALL");
  const [selectedStorageFilter, setSelectedStorageFilter] = useState<string>("ALL");

  const evidenceTypes = ["ALL", ...Object.values(EvidenceType)];
  const storageTiers = ["ALL", "Enclave", "Cold Storage", "Hot Tier"];

  // Filtering
  const filteredEvidence = evidenceList.filter((ev) => {
    const matchesSearch = 
      ev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ev.sha256.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedTypeFilter === "ALL" || ev.type === selectedTypeFilter;
    const matchesStorage = selectedStorageFilter === "ALL" || ev.storageStatus === selectedStorageFilter;

    return matchesSearch && matchesType && matchesStorage;
  });

  const getEvidenceIcon = (type: EvidenceType) => {
    switch (type) {
      case EvidenceType.IMAGE: return ImageIcon;
      case EvidenceType.QR_CODE: return FileCode;
      case EvidenceType.PDF: return FileText;
      case EvidenceType.CHAT_EXPORT: return FileCode;
      case EvidenceType.AUDIO: return FileCode;
      default: return FileLock2;
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold tracking-tight">National Secure Evidence Repository</h2>
        <p className="text-xs text-slate-400 font-medium">
          Secure air-gapped cryptographic enclave holding verified digital exhibits, EXIF logs, and chain-of-custody anchors.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className={`p-4 rounded-xl border space-y-4 ${
        isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
      }`}>
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              placeholder="Filter by name, ID, or SHA-256..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded border text-xs outline-none bg-slate-950/40 border-slate-800 text-slate-200"
            />
          </div>

          <div className="flex flex-wrap gap-4 items-center w-full md:w-auto text-xs font-mono">
            {/* Storage Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase">STORAGE:</span>
              <select
                value={selectedStorageFilter}
                onChange={(e) => setSelectedStorageFilter(e.target.value)}
                className="px-2 py-1 rounded border bg-slate-950 border-slate-800 text-slate-300 text-[11px]"
              >
                {storageTiers.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Type Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-850">
          {evidenceTypes.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTypeFilter(t)}
              className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold transition-all uppercase cursor-pointer ${
                selectedTypeFilter === t
                  ? "bg-blue-600 text-white"
                  : isDarkMode
                    ? "bg-slate-950 text-slate-400 border border-slate-850 hover:bg-slate-800"
                    : "bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200"
              }`}
            >
              {t.replace(" / ", "/")}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Evidence Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvidence.map((ev) => {
          const Icon = getEvidenceIcon(ev.type);
          return (
            <div 
              key={ev.id}
              className={`p-5 rounded-xl border flex flex-col justify-between h-[310px] transition-all duration-200 hover:-translate-y-0.5 group ${
                isDarkMode 
                  ? "bg-slate-900/60 border-slate-800/80 hover:border-slate-700 shadow-slate-950/20" 
                  : "bg-white border-slate-200 hover:border-slate-300 shadow-slate-200/40 shadow-sm"
              }`}
            >
              <div className="space-y-3">
                {/* Header info */}
                <div className="flex justify-between items-start border-b border-slate-950 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-slate-950 text-blue-400 border border-slate-900">
                      <Icon className="w-4 h-4 shrink-0" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">{ev.type}</span>
                      <p className="text-xs font-bold font-sans text-slate-200 leading-none truncate max-w-[120px]">{ev.name}</p>
                    </div>
                  </div>
                  <span className="text-blue-500 font-mono text-[10px] font-bold">{ev.id}</span>
                </div>

                {/* SHA-256 Break-all */}
                <div className="space-y-1 bg-slate-950 p-2.5 rounded border border-slate-950 font-mono text-[9px]">
                  <span className="text-slate-500 block">SHA-256 CRYPT-LOCK SECURE:</span>
                  <span className="text-slate-300 block break-all font-bold tracking-tight">
                    {ev.sha256}
                  </span>
                </div>

                {/* Key metadata logs */}
                <div className="space-y-1.5 font-mono text-[10px] text-slate-400">
                  <div className="flex justify-between border-b border-slate-950/40 pb-0.5">
                    <span>DEVICE:</span>
                    <span className="text-slate-200 font-bold truncate max-w-[110px]">{ev.metadata?.deviceModel || "N/A"}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-950/40 pb-0.5">
                    <span>GPS LOC:</span>
                    <span className="text-slate-200 font-bold truncate max-w-[110px]">{ev.metadata?.gpsCoordinates || "N/A"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>STORAGE TIER:</span>
                    <span className="text-blue-400 font-bold">{ev.storageStatus}</span>
                  </div>
                </div>
              </div>

              {/* Integrity status / action button footer */}
              <div className="border-t border-slate-950 pt-3 flex items-center justify-between">
                <div className="flex items-center gap-1 text-[9px] font-mono text-emerald-400 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>ECC INTEGRITY OK</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedEvidenceId(ev.id);
                      setCurrentView(3); // Switch to Screen 3 (Forensic Evidence Analyzer)
                    }}
                    title="Mount in Analyzer"
                    className="p-1.5 rounded bg-slate-950 border border-slate-900 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    title="Download Copy with Certificate"
                    className="p-1.5 rounded bg-slate-950 border border-slate-900 text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer"
                  >
                    <HardDriveDownload className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
