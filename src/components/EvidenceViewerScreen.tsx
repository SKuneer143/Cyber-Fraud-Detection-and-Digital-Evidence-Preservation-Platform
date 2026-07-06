import React, { useState } from "react";
import { usePlatform } from "../context/PlatformContext";
import { EvidenceType } from "../types";
import { 
  FileLock2, 
  Search, 
  Clock, 
  MapPin, 
  Smartphone, 
  User, 
  CheckCircle2, 
  AlertOctagon, 
  ChevronRight, 
  Play, 
  Pause, 
  FileText, 
  Image as ImageIcon, 
  FileCode, 
  Lock, 
  Fingerprint, 
  Compass, 
  Tag
} from "lucide-react";

export const EvidenceViewerScreen: React.FC = () => {
  const { evidenceList, selectedEvidenceId, setSelectedEvidenceId, isDarkMode } = usePlatform();
  const [searchTerm, setSearchTerm] = useState("");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Filters
  const filteredEvidence = evidenceList.filter((ev) => 
    ev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ev.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ev.sha256.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedEvidence = evidenceList.find((ev) => ev.id === selectedEvidenceId) || evidenceList[0];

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
    <div className="space-y-6 h-full flex flex-col">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 shrink-0">
        <h2 className="text-xl font-bold tracking-tight">Digital Evidence Forensic Laboratory</h2>
        <p className="text-xs text-slate-400 font-medium">
          Secure Chain of Custody ledger and EXIF metadata extractor. Every asset is sealed using SHA-256 anchoring.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Left column: Evidence Directory selector */}
        <div className={`p-4 rounded-xl border flex flex-col h-[500px] lg:h-auto min-h-0 ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="relative mb-3 shrink-0">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              placeholder="Filter secured hashes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded border text-xs outline-none bg-slate-950/40 border-slate-800 focus:border-blue-500 text-slate-200"
            />
          </div>

          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-2 block shrink-0">
            Hashed Assets In Enclave ({filteredEvidence.length})
          </span>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
            {filteredEvidence.map((ev) => {
              const Icon = getEvidenceIcon(ev.type);
              const isSelected = selectedEvidence?.id === ev.id;
              return (
                <button
                  key={ev.id}
                  onClick={() => {
                    setSelectedEvidenceId(ev.id);
                    setIsPlayingAudio(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs font-mono transition-all duration-150 flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-blue-600/10 border-blue-500 text-blue-400"
                      : isDarkMode
                        ? "bg-slate-950/20 border-slate-950 text-slate-400 hover:bg-slate-800/40"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${
                    isSelected ? "bg-blue-500/10 text-blue-400" : "bg-slate-800 text-slate-400"
                  }`}>
                    <Icon className="w-4 h-4 shrink-0" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-sans font-bold text-[11px] truncate text-slate-200">{ev.name}</p>
                    <span className="text-[9px] text-slate-500 truncate block font-mono">
                      SHA-256: {ev.sha256.substring(0, 8)}...{ev.sha256.substring(56)}
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Center & Right columns: Forensic Viewer Panel */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-5 gap-6 min-h-0 flex-1">
          
          {/* Center: File Preview */}
          <div className={`md:col-span-3 p-5 rounded-xl border flex flex-col gap-4 min-h-0 ${
            isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
          }`}>
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 shrink-0">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Evidence Sandbox Preview</span>
              <span className="text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-bold uppercase">
                VALID CRYPT-LOCK
              </span>
            </div>

            {/* Simulated Live Preview Sandbox Container */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-lg p-4 overflow-y-auto font-mono text-xs text-slate-300 flex flex-col items-center justify-center min-h-[250px]">
              {selectedEvidence ? (
                <>
                  {selectedEvidence.type === EvidenceType.CHAT_EXPORT && (
                    <div className="w-full space-y-2 text-[11px]">
                      <div className="border-b border-slate-900 pb-1.5 text-slate-500 flex justify-between">
                        <span>PREVIEW TYPE: SECURE LOG</span>
                        <span>LINE_COUNT: 22</span>
                      </div>
                      <div className="bg-slate-900/40 p-2.5 rounded text-blue-300 border border-slate-800/40 leading-relaxed max-h-[220px] overflow-y-auto">
                        <p className="text-slate-500 text-[10px]">[2026-07-06 08:10:22 IST] System Dump WhatsApp Export:</p>
                        <p className="mt-1 font-semibold text-slate-200"><span className="text-red-400">[Suspect]:</span> Urgent notice! Your credit card points are expiring. Transfer ₹1,45,000 using our instant server node link or your card will be terminated permanently!</p>
                        <p className="mt-1 font-semibold text-slate-200"><span className="text-blue-400">[Victim]:</span> Okay, I clicked the reward-icici.online link, but it's asking for my password and OTP.</p>
                        <p className="mt-1 font-semibold text-slate-200"><span className="text-red-400">[Suspect]:</span> Yes, enter OTP code now to freeze card termination!</p>
                        <p className="mt-1 font-semibold text-slate-200"><span className="text-slate-500">[System Note]:</span> Malicious domain flagged in thread: reward-icici.online</p>
                      </div>
                    </div>
                  )}

                  {selectedEvidence.type === EvidenceType.IMAGE && (
                    <div className="flex flex-col items-center gap-2 text-center">
                      <ImageIcon className="w-12 h-12 text-slate-500 animate-pulse mb-1" />
                      <span className="font-bold font-sans text-slate-200">{selectedEvidence.name}</span>
                      <p className="text-[10px] text-slate-500 max-w-xs leading-normal">
                        Security Notice: Binary assets are isolated inside an air-gapped forensic container to block local script execution.
                      </p>
                      <button className="mt-2 text-[10px] font-bold text-blue-400 hover:text-blue-300 border border-blue-500/20 bg-blue-500/5 px-2.5 py-1 rounded">
                        Mount in High-Resolution Sandbox
                      </button>
                    </div>
                  )}

                  {selectedEvidence.type === EvidenceType.QR_CODE && (
                    <div className="flex flex-col items-center gap-3 text-center w-full">
                      <div className="w-24 h-24 bg-white p-2 rounded-lg border-2 border-blue-500/40 shadow-lg relative flex items-center justify-center shrink-0">
                        {/* Custom SVG QR Code Placeholder */}
                        <svg className="w-full h-full text-slate-950" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M2,2 H8 V8 H2 Z M4,4 H6 V6 H4 Z M16,2 H22 V8 H16 Z M18,4 H20 V6 H18 Z M2,16 H8 V22 H2 Z M4,18 H6 V20 H4 Z M11,11 H13 V13 H11 Z M11,15 H13 V17 H11 Z M15,11 H17 V13 H17 Z M15,15 H17 V17 H15 Z M10,10 H14 V14 H10 Z M10,16 H14 V18 H10 Z" />
                        </svg>
                      </div>
                      <span className="font-bold text-amber-500 text-[10px] uppercase tracking-wider bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">UPI INTENT DETECTED</span>
                      <p className="bg-slate-900 p-2 rounded text-[10px] text-red-400 font-mono text-center border border-slate-800 w-full truncate">
                        {selectedEvidence.metadata?.qrUrl || "upi://pay?pa=paytm-scammer@paytm"}
                      </p>
                    </div>
                  )}

                  {selectedEvidence.type === EvidenceType.AUDIO && (
                    <div className="flex flex-col items-center gap-4 text-center w-full max-w-xs">
                      <div className="flex items-center justify-center gap-4">
                        <button
                          onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                          className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                        >
                          {isPlayingAudio ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                        </button>
                        <div className="text-left font-sans">
                          <p className="text-xs font-bold text-slate-200">Recording Analyzer</p>
                          <span className="text-[10px] text-slate-500 font-mono">0:22 / 2:45</span>
                        </div>
                      </div>

                      {/* Animated audio waves */}
                      <div className="flex items-end justify-center gap-1.5 w-full h-8 bg-slate-900 rounded border border-slate-800 p-1.5">
                        {[40, 20, 60, 90, 30, 70, 50, 80, 20, 60, 40, 80, 50, 70, 30].map((h, i) => (
                          <div 
                            key={i} 
                            style={{ height: `${isPlayingAudio ? Math.max(10, Math.floor(Math.random() * 100)) : h}%` }}
                            className="bg-blue-500 w-1 rounded transition-all duration-300"
                          ></div>
                        ))}
                      </div>

                      <p className="text-[10px] text-slate-500 leading-normal">
                        Spectral print loaded. AI is active checking caller biometric profile indicators.
                      </p>
                    </div>
                  )}

                  {selectedEvidence.type === EvidenceType.PDF && (
                    <div className="flex flex-col items-center gap-2 text-center">
                      <FileText className="w-12 h-12 text-slate-500 mb-1" />
                      <span className="font-bold text-slate-200">{selectedEvidence.name}</span>
                      <p className="text-[10px] text-slate-500 max-w-xs leading-normal">
                        PDF document decrypted. Found 2 email header logs. SPF verification check failed.
                      </p>
                      <button className="mt-2 text-[10px] font-bold text-blue-400 hover:text-blue-300 border border-blue-500/20 bg-blue-500/5 px-2.5 py-1 rounded">
                        Inspect Email Mailserver Relay Headers
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center text-slate-500">
                  Select an evidence block to mount in sandbox.
                </div>
              )}
            </div>

            {/* Chain of Custody Timeline */}
            <div className="space-y-2 shrink-0">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                Chain of Custody Timeline Ledgers
              </span>
              <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800/40 space-y-2 max-h-[140px] overflow-y-auto">
                {selectedEvidence?.chainOfCustody.map((coh, cIdx) => (
                  <div key={cIdx} className="flex gap-2.5 text-[10px] relative font-sans">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-1"></div>
                      {cIdx < selectedEvidence.chainOfCustody.length - 1 && (
                        <div className="w-[1px] bg-slate-800 flex-1 my-1"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 pb-1.5 border-b border-slate-900/60">
                      <div className="flex justify-between font-mono text-[9px] text-slate-500 mb-0.5">
                        <span>{coh.actorName} ({coh.actorDesignation})</span>
                        <span>{new Date(coh.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-slate-300 font-medium leading-normal">{coh.action}</p>
                      <span className="text-[8px] font-mono text-slate-500 truncate block mt-0.5">
                        ECC-SIG: {coh.signatureHash}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Metadata Panel */}
          <div className={`md:col-span-2 p-5 rounded-xl border flex flex-col justify-between min-h-0 ${
            isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
          }`}>
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
                <Fingerprint className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">EXIF & Forensic Registry</h3>
              </div>

              {selectedEvidence ? (
                <div className="space-y-3.5 text-xs font-mono">
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-500 block">ORIGINAL FILE:</span>
                    <span className="text-slate-200 font-bold truncate block">{selectedEvidence.name}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-b border-slate-900 pb-3">
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 block">FILE SIZE:</span>
                      <span className="text-slate-200 font-semibold">{selectedEvidence.size}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 block">STORAGE:</span>
                      <span className="text-blue-400 font-semibold">{selectedEvidence.storageStatus}</span>
                    </div>
                  </div>

                  <div className="space-y-1 border-b border-slate-900 pb-3">
                    <span className="text-[9px] text-slate-500 block">SHA-256 INTEGRITY BLOCKED:</span>
                    <span className="text-slate-300 break-all text-[9px] font-bold leading-normal block">
                      {selectedEvidence.sha256}
                    </span>
                  </div>

                  <div className="space-y-2 border-b border-slate-900 pb-3">
                    <span className="text-[9px] text-slate-500 flex items-center gap-1"><Compass className="w-3.5 h-3.5" /> EXIF GPS HARDWARE TARGET:</span>
                    <div className="bg-slate-950 p-2 rounded text-[10px] text-slate-400 leading-normal border border-slate-900">
                      <div className="flex justify-between">
                        <span>COORDINATES:</span>
                        <span className="text-slate-200 font-bold">{selectedEvidence.metadata?.gpsCoordinates || "N/A"}</span>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span>DEVICE:</span>
                        <span className="text-slate-200 font-bold">{selectedEvidence.metadata?.deviceModel || "N/A"}</span>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span>OWNER PROFILE:</span>
                        <span className="text-slate-200 font-bold">{selectedEvidence.metadata?.ownerName || "N/A"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-500 flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> DETECTED THREAT INDICATORS:</span>
                    <div className="space-y-1">
                      {selectedEvidence.metadata?.suspiciousIndicators?.map((ind, iIdx) => (
                        <div key={iIdx} className="bg-red-500/5 text-red-400 text-[9px] font-sans px-2.5 py-1 rounded border border-red-500/10">
                          {ind}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-xs text-slate-500">
                  Select an asset to view forensic parameters.
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[9px] text-slate-500">SIGNATURE HASH AUTHENTIC</span>
              <div className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
