import React, { useState } from "react";
import { usePlatform } from "../context/PlatformContext";
import { RiskLevel } from "../types";
import { 
  BrainCircuit, 
  ChevronRight, 
  Cpu, 
  Compass, 
  FolderLock, 
  HelpCircle, 
  History, 
  MessageSquare, 
  Play, 
  ShieldCheck, 
  Sliders, 
  Sparkles, 
  Terminal, 
  AlertTriangle,
  Flame,
  CheckCircle2
} from "lucide-react";

export const EngineScreen: React.FC = () => {
  const { 
    complaints, 
    aiProcessingState, 
    triggerAIInvestigation, 
    isDarkMode 
  } = usePlatform();

  const [selectedCompId, setSelectedCompId] = useState<string>(complaints[0]?.id || "");

  const activeComplaint = complaints.find(c => c.id === selectedCompId) || complaints[0];

  // AI Pipeline Nodes (13 Nodes)
  const engineNodes = [
    { label: "Raw Complaint Intake", desc: "Citizen complaint payload verification" },
    { label: "NLP Semantic Analysis", desc: "Keyword semantic mapping" },
    { label: "OCR Scan Extraction", desc: "Text reading on receipts / screenshots" },
    { label: "Entity Extraction", desc: "Tracing accounts, UPI, IP nodes" },
    { label: "Fraud Pattern Matching", desc: "Clustering signatures against scam hubs" },
    { label: "URL Verification Check", desc: "Validating spoofed domains against whois" },
    { label: "QR Code UPI Extraction", desc: "De-obfuscating deep UPI intent structures" },
    { label: "Duplicate Cross-Check", desc: "Graph matching across 72h window" },
    { label: "Risk Score Calculation", desc: "Dynamic multi-factor threat calculation" },
    { label: "Evidence Enclave Vault", desc: "Archiving structural files with SHA-256" },
    { label: "Priority Classification", desc: "Heuristic-based assignment" },
    { label: "Case Router Trigger", desc: "Investigator match based on load balance" },
    { label: "Court Report Provision", desc: "Pre-filling charge sheet timeline" }
  ];

  // Helper to check node state
  const getNodeState = (nodeIdx: number) => {
    if (!aiProcessingState || aiProcessingState.complaintId !== selectedCompId) {
      return "standby";
    }

    const currentStage = aiProcessingState.stage;
    if (currentStage === "completed") return "completed";

    const stagesMapping = [
      "received", "ocr", "evidence_validation", "metadata", "sha256", "timestamp",
      "classification", "risk_score", "duplicate", "repository", "priority", "assigned", "report"
    ];

    const currentStageIdx = stagesMapping.indexOf(currentStage);

    if (nodeIdx < currentStageIdx) return "completed";
    if (nodeIdx === currentStageIdx) return "active";
    return "standby";
  };

  const handleStartAIScan = () => {
    if (selectedCompId) {
      triggerAIInvestigation(selectedCompId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Intelligent AI Investigation Engine</h2>
          <p className="text-xs text-slate-400 font-medium">
            Cognitive multi-model system executing deep entity extraction, risk heuristics, and threat vector correlation.
          </p>
        </div>

        {/* Complaint selector */}
        <div className="flex items-center gap-3">
          <label className="text-xs font-semibold text-slate-400">Select Target Complaint:</label>
          <select
            value={selectedCompId}
            onChange={(e) => setSelectedCompId(e.target.value)}
            disabled={aiProcessingState?.stage !== "completed" && aiProcessingState !== null}
            className="px-3 py-1.5 rounded border text-xs outline-none bg-slate-950 border-slate-800 text-slate-200"
          >
            {complaints.map(c => (
              <option key={c.id} value={c.id}>{c.id} ({c.citizenName})</option>
            ))}
          </select>

          <button
            onClick={handleStartAIScan}
            disabled={aiProcessingState !== null && aiProcessingState.stage !== "completed"}
            className="px-3.5 py-1.5 rounded bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-blue-500/10 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Process AI Forensics</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Col & Center visualizer: Animated AI extraction pipeline */}
        <div className={`xl:col-span-2 p-5 rounded-xl border flex flex-col gap-4 ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="flex justify-between items-center border-b border-slate-800/60 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Intelligent Pipeline Visualizer</span>
            {aiProcessingState?.complaintId === selectedCompId && (
              <div className="flex items-center gap-2 text-[10px] text-blue-400 animate-pulse font-mono">
                <Terminal className="w-3.5 h-3.5" />
                <span>EXECUTING COGNITIVE EXTRACTIONS...</span>
              </div>
            )}
          </div>

          {/* AI Workflow Nodes Grid / Scroll List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
            {engineNodes.map((node, nIdx) => {
              const nodeState = getNodeState(nIdx);

              return (
                <div 
                  key={nIdx}
                  className={`p-3 rounded-lg border flex items-start gap-3 transition-all duration-300 relative ${
                    nodeState === "active"
                      ? "bg-blue-500/10 border-blue-500 shadow-md shadow-blue-500/5 scale-[1.01]"
                      : nodeState === "completed"
                        ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400"
                        : "bg-slate-950/25 border-slate-950 text-slate-500 opacity-60"
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg font-mono text-[10px] font-bold flex items-center justify-center shrink-0 border ${
                    nodeState === "active"
                      ? "bg-blue-600 text-white border-blue-500 animate-pulse"
                      : nodeState === "completed"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-slate-900 text-slate-500 border-slate-800"
                  }`}>
                    {nIdx + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-bold ${
                      nodeState === "active" ? "text-blue-400" : nodeState === "completed" ? "text-slate-300" : "text-slate-500"
                    }`}>{node.label}</p>
                    <p className="text-[10px] text-slate-500 leading-normal truncate">{node.desc}</p>
                  </div>

                  {nodeState === "completed" && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  )}
                  {nodeState === "active" && (
                    <span className="w-3.5 h-3.5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin shrink-0 mt-0.5"></span>
                  )}
                </div>
              );
            })}
          </div>

          {/* AI console logger */}
          <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg font-mono text-[10px] text-slate-400 max-h-[140px] overflow-y-auto space-y-1">
            <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block border-b border-slate-900 pb-1 mb-1.5">Intelligent Parser Logs</span>
            {aiProcessingState?.complaintId === selectedCompId ? (
              aiProcessingState.logs.map((log, lIdx) => (
                <div key={lIdx} className="flex gap-2 leading-relaxed">
                  <span className="text-blue-500 shrink-0">[$]</span>
                  <p>{log}</p>
                </div>
              ))
            ) : (
              <div className="text-slate-600">
                [$] Standby. Select complaint and click 'Process AI Forensics' to parse parameters.
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Priority, Stats & Explainable AI */}
        <div className="space-y-6">
          
          {/* Top Panel: Confidence Scores */}
          <div className={`p-5 rounded-xl border space-y-4 ${
            isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
          }`}>
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Confidence Parameters</h3>
            </div>

            <div className="space-y-3 text-xs font-sans">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>AI CONFIDENCE MATCH:</span>
                  <span className="text-emerald-400 font-bold">{(activeComplaint?.riskScore * 1.15).toFixed(0)}%</span>
                </div>
                <div className="bg-slate-950 h-1.5 rounded overflow-hidden">
                  <div 
                    style={{ width: `${Math.min(100, activeComplaint?.riskScore * 1.15)}%` }}
                    className="bg-emerald-500 h-full"
                  ></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>FRAUD PATTERN PROBABILITY:</span>
                  <span className="text-red-400 font-bold">{activeComplaint?.riskScore}%</span>
                </div>
                <div className="bg-slate-950 h-1.5 rounded overflow-hidden">
                  <div 
                    style={{ width: `${activeComplaint?.riskScore}%` }}
                    className="bg-red-500 h-full"
                  ></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>EVIDENCE SUFFICIENCY SCALE:</span>
                  <span className="text-blue-400 font-bold">{activeComplaint?.evidenceCount > 0 ? "95%" : "15%"}</span>
                </div>
                <div className="bg-slate-950 h-1.5 rounded overflow-hidden">
                  <div 
                    style={{ width: `${activeComplaint?.evidenceCount > 0 ? 95 : 15}%` }}
                    className="bg-blue-500 h-full"
                  ></div>
                </div>
              </div>

              <div className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded border border-slate-900 mt-2 text-[10px] font-mono">
                <span>CASE PRIORITY LEVEL:</span>
                <span className={`px-1.5 py-0.5 rounded font-bold uppercase ${
                  activeComplaint?.riskLevel === RiskLevel.CRITICAL 
                    ? "bg-red-500/10 text-red-400 border border-red-500/20" 
                    : activeComplaint?.riskLevel === RiskLevel.HIGH 
                      ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" 
                      : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                }`}>{activeComplaint?.riskLevel || "STANDBY"}</span>
              </div>
            </div>
          </div>

          {/* Bottom Panel: Explainable AI Panel */}
          <div className={`p-5 rounded-xl border space-y-4 ${
            isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
          }`}>
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Explainable AI Core</h3>
            </div>

            <div className="space-y-3 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-slate-500 block uppercase">Classification Reason:</span>
                <p className="text-[11px] text-slate-300 leading-relaxed font-medium bg-slate-950/20 p-2 rounded border border-slate-950">
                  Semantic syntax pattern mirrors known credit card/reward phishing vectors. OTP requesting phrase identified during OCR and chat scans: <span className="text-blue-400 font-mono">"{activeComplaint?.bankName} reward redemption link"</span>.
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] font-mono text-slate-500 block uppercase">Detected Keywords:</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Expiry Alert", "Reward Redeem", "IMPS Debit", "UPI OTP", "Verify KYC"].map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950 text-slate-400 border border-slate-900"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-1.5 border-t border-slate-950">
                <span className="text-[9px] font-mono text-slate-500 block uppercase flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> SUSPICIOUS ATTRIBUTES:
                </span>
                <div className="space-y-1.5 text-[10px] font-mono text-slate-400">
                  <div className="flex justify-between border-b border-slate-950 pb-1">
                    <span>MULE UPI ID:</span>
                    <span className="text-slate-200 font-bold truncate max-w-[120px]">paytm-scammer@paytm</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-950 pb-1">
                    <span>IP ROUTE:</span>
                    <span className="text-slate-200 font-bold">185.220.101.5 (Tor Node)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
