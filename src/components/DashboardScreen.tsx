import React, { useState } from "react";
import { usePlatform } from "../context/PlatformContext";
import { CaseStatus, RiskLevel } from "../types";
import { 
  TrendingUp, 
  ShieldCheck, 
  Clock, 
  FileCheck, 
  AlertTriangle, 
  IndianRupee, 
  Radio, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  Activity, 
  Brain,
  Gauge
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from "recharts";
import { BANK_WISE_DATA, FRAUD_TYPES_DIST, STATE_WISE_DATA, INDIA_HOTSPOTS } from "../data";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export const DashboardScreen: React.FC = () => {
  const { 
    complaints, 
    cases, 
    evidenceList, 
    aiProcessingState, 
    isDarkMode, 
    setCurrentView,
    triggerAIInvestigation
  } = usePlatform();

  const [activeHotspot, setActiveHotspot] = useState<typeof INDIA_HOTSPOTS[0] | null>(INDIA_HOTSPOTS[0]);

  // Derived dashboard metrics
  const totalComplaints = complaints.length;
  const activeInvestigations = cases.filter(c => c.status !== CaseStatus.CLOSED).length;
  const highRiskCases = complaints.filter(c => c.riskLevel === RiskLevel.HIGH || c.riskLevel === RiskLevel.CRITICAL).length;
  const totalEvidence = evidenceList.length;
  const evidenceIntegrity = 100; // Hardcoded in secure enclave system
  const avgInvestigationTime = "14.8 Hrs";
  const courtReportsGenerated = cases.filter(c => c.status === CaseStatus.REPORT_GENERATION || c.status === CaseStatus.CLOSED).length;
  const totalLossVal = complaints.reduce((sum, c) => sum + c.amount, 0);
  const fraudPrevented = `₹${((totalLossVal * 0.42) / 10000000).toFixed(2)} Cr`; // Simulated prevention metric

  const kpis = [
    { label: "Total Complaints", value: totalComplaints, change: "+12% today", icon: Radio, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Active Cases", value: activeInvestigations, change: "Pending assign", icon: Activity, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "High Risk Flags", value: highRiskCases, change: "Critical threat", icon: AlertTriangle, color: "text-red-500", bg: "bg-red-500/10" },
    { label: "Evidence Enclave", value: totalEvidence, change: "Crypt-locked", icon: ShieldCheck, color: "text-indigo-400", bg: "bg-indigo-500/10" },
    { label: "Evidence Integrity", value: `${evidenceIntegrity}%`, change: "SHA-256 Validated", icon: CheckCircle2, color: "text-teal-400", bg: "bg-teal-500/10" },
    { label: "Avg Response Time", value: avgInvestigationTime, change: "Target: <24h", icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Court Reports", value: courtReportsGenerated, change: "Ready for Trial", icon: FileCheck, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Fraud Prevented", value: fraudPrevented, change: "Direct intercept", icon: IndianRupee, color: "text-pink-500", bg: "bg-pink-500/10" }
  ];

  // Pipeline stages list
  const pipelineStages = [
    { key: "received", label: "Complaint Received" },
    { key: "ocr", label: "OCR Scan Extraction" },
    { key: "evidence_validation", label: "Evidence Validation" },
    { key: "metadata", label: "Metadata Parsing" },
    { key: "sha256", label: "SHA-256 Hash Locked" },
    { key: "timestamp", label: "Time Anchor Fixed" },
    { key: "classification", label: "Fraud Classification" },
    { key: "risk_score", label: "Risk Gauge Scoring" },
    { key: "duplicate", label: "Duplicate Detection" },
    { key: "repository", label: "Enclave Vault Entry" },
    { key: "priority", label: "Priority Assigned" },
    { key: "assigned", label: "Officer Assigned" },
    { key: "report", label: "Court Report Ready" }
  ];

  // Get active complaint in AI workflow if exists, else the latest complaint
  const activeProcessingComplaint = aiProcessingState 
    ? complaints.find(c => c.id === aiProcessingState.complaintId) 
    : complaints[0];

  return (
    <div className="space-y-6">
      {/* Page Title with Simulation Status Banner */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 p-5 rounded-xl bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-transparent border border-blue-500/20 shadow-sm">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2 py-0.5 rounded text-[9px] font-extrabold bg-blue-600 text-white tracking-widest uppercase">SYSTEM ROOT</span>
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">PROJECT DIRECTOR: SHAIK ABDUL MUNEER (ASST. PROFESSOR)</span>
          </div>
          <h2 className="text-xl font-extrabold tracking-tight">
            Cyber Fraud Detection & Digital Evidence Preservation Platform
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-1">
            National forensic operations, automated digital evidence extraction, and real-time security telemetry.
          </p>
        </div>
        {aiProcessingState && (
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400 animate-pulse shrink-0">
            <Brain className="w-4 h-4 shrink-0" />
            <span className="font-semibold text-[10px]">AI ENGINE PROCESSING: {aiProcessingState.complaintId}</span>
          </div>
        )}
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div 
              key={idx} 
              className={`p-4 rounded-xl border relative overflow-hidden transition-all duration-200 ${
                isDarkMode 
                  ? "bg-slate-900/60 border-slate-800/80 shadow-slate-950/20" 
                  : "bg-white border-slate-200/80 shadow-slate-200/40"
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">{kpi.label}</span>
                <div className={`p-1.5 rounded-lg ${kpi.color} ${kpi.bg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono tracking-tight">{kpi.value}</span>
                <span className="text-[9px] font-semibold text-slate-500">{kpi.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Core Layout: Map, Feeds, AI Pipeline */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left column: Heat Map & Interactive Tooltip */}
        <div className={`xl:col-span-2 p-5 rounded-xl border flex flex-col gap-4 ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="flex justify-between items-center border-b border-slate-800/60 pb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-500" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">National Fraud Hotspots Map</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">Source: CEIR / Indian Cyber Cell Grid</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
            {/* Indian SVG Interactive Grid Map */}
            <div className="md:col-span-2 bg-slate-950/40 rounded-lg p-2 border border-slate-800/40 relative min-h-[300px] flex items-center justify-center overflow-hidden">
              {/* Styled Abstract India Border */}
              <svg 
                viewBox="0 0 200 240" 
                className="w-full h-full max-h-[300px] text-slate-800 dark:text-slate-900 opacity-30 select-none pointer-events-none"
              >
                <path 
                  fill="currentColor" 
                  stroke="rgba(59, 130, 246, 0.2)" 
                  strokeWidth="1.5"
                  d="M100,10 L108,12 L114,8 L122,12 L128,10 L124,18 L130,22 L128,32 L132,38 L142,34 L152,38 L154,48 L162,54 L164,68 L174,74 L178,82 L164,88 L152,82 L148,88 L136,88 L130,94 L138,104 L142,118 L154,124 L162,118 L170,126 L172,136 L164,142 L148,138 L134,136 L124,138 L120,146 L122,154 L114,166 L108,178 L104,188 L100,210 L94,228 L88,234 L82,216 L84,198 L80,186 L74,178 L78,162 L66,158 L54,152 L42,142 L30,136 L14,132 L8,124 L12,118 L18,108 L28,112 L38,104 L34,92 L24,84 L28,74 L32,62 L42,68 L48,58 L46,44 L54,34 L66,38 L76,26 L80,22 L86,18 Z" 
                />
              </svg>

              {/* Pulsating Hotspot markers mapped geographically */}
              {INDIA_HOTSPOTS.map((hotspot, idx) => {
                // Map coordinates roughly to SVG viewport
                const mapLat = (35.5 - hotspot.lat) * 10;
                const mapLng = (hotspot.lng - 68) * 8.5;
                
                const isSelected = activeHotspot?.name === hotspot.name;

                return (
                  <button
                    key={idx}
                    onClick={() => setActiveHotspot(hotspot)}
                    style={{ top: `${mapLat}%`, left: `${mapLng}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer"
                  >
                    <span className="relative flex h-4 w-4">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        hotspot.intensity === "CRITICAL" ? "bg-red-400" : hotspot.intensity === "HIGH" ? "bg-orange-400" : "bg-yellow-400"
                      }`}></span>
                      <span className={`relative inline-flex rounded-full h-3 w-3 border border-white/20 shadow-lg ${
                        isSelected 
                          ? "ring-2 ring-white scale-125 bg-blue-500" 
                          : hotspot.intensity === "CRITICAL" ? "bg-red-600" : hotspot.intensity === "HIGH" ? "bg-orange-500" : "bg-yellow-500"
                      }`}></span>
                    </span>
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap bg-slate-900 border border-slate-800 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                      {hotspot.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Hotspot details sidebar panel */}
            <div className="flex flex-col justify-between bg-slate-950/25 border border-slate-800/40 p-4 rounded-lg">
              {activeHotspot ? (
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                      activeHotspot.intensity === "CRITICAL" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                    }`}>
                      {activeHotspot.intensity} CYBER HUB
                    </span>
                    <h4 className="text-sm font-extrabold tracking-tight">{activeHotspot.name}</h4>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-slate-900 pb-1.5 font-mono text-[10px] text-slate-400">
                      <span>GEOLOCATION:</span>
                      <span className="text-slate-200">{activeHotspot.lat}° N, {activeHotspot.lng}° E</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-900 pb-1.5 font-mono text-[10px] text-slate-400">
                      <span>ACTIVE CLUSTER SEED:</span>
                      <span className="text-blue-400 font-bold">{activeHotspot.count} Active Cases</span>
                    </div>
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] text-slate-400">DOMINANT SCAM VECTOR:</span>
                      <p className="bg-slate-950 px-2 py-1.5 rounded text-[10px] font-mono text-amber-500 border border-slate-800/60 leading-relaxed font-semibold">
                        {activeHotspot.scam}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-xs text-slate-500">
                  Select a hotspot node on the Indian map.
                </div>
              )}

              <div className="pt-4 border-t border-slate-900 mt-4 text-[9px] text-slate-500 leading-normal">
                Click map nodes to analyze regional cybercrime vectors. Cross-border networks trigger automatic multi-jurisdictional warrants.
              </div>
            </div>
          </div>
        </div>

        {/* Right column: AI Processing Panel & Risk Gauge */}
        <div className={`p-5 rounded-xl border flex flex-col justify-between ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="flex items-center gap-2 border-b border-slate-800/60 pb-3">
            <Brain className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Intelligent Investigation Pipeline</h3>
          </div>

          {/* Scrolling Workflow Stages */}
          <div className="my-4 space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
            {pipelineStages.map((stage, sIdx) => {
              const isCompleted = aiProcessingState
                ? pipelineStages.findIndex(s => s.key === aiProcessingState.stage) >= sIdx || aiProcessingState.stage === "completed"
                : false;
              const isCurrent = aiProcessingState?.stage === stage.key;
              const hasCompTime = aiProcessingState?.stagesTime?.[stage.key];

              return (
                <div 
                  key={stage.key} 
                  className={`flex items-center justify-between px-3 py-1.5 rounded-lg border text-[11px] font-mono transition-all duration-150 ${
                    isCurrent 
                      ? "bg-blue-500/10 border-blue-500 text-blue-400" 
                      : isCompleted 
                        ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400" 
                        : "bg-slate-950/20 border-slate-950 text-slate-500"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    ) : isCurrent ? (
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin shrink-0"></span>
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-800 shrink-0"></span>
                    )}
                    <span className="font-medium">{stage.label}</span>
                  </div>
                  {isCompleted && (
                    <span className="text-[9px] text-slate-500 font-bold">
                      {hasCompTime || "0.15s"}
                    </span>
                  )}
                  {isCurrent && (
                    <span className="text-[8px] bg-blue-500/20 text-blue-300 px-1 rounded animate-pulse">
                      ACTIVE
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Interactive Risk Gauge for current/selected complaint */}
          <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">AI Fraud Assessment</span>
              <p className="text-[11px] font-semibold text-slate-300">
                Active ID: <span className="text-blue-500 font-mono font-bold">{activeProcessingComplaint?.id || "N/A"}</span>
              </p>
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold uppercase inline-block mt-1 ${
                activeProcessingComplaint?.riskLevel === RiskLevel.CRITICAL 
                  ? "bg-red-500/10 text-red-400 border border-red-500/20" 
                  : activeProcessingComplaint?.riskLevel === RiskLevel.HIGH 
                    ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" 
                    : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
              }`}>
                {activeProcessingComplaint?.riskLevel || "STANDBY"}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5 bg-slate-950/40 p-3 rounded-lg border border-slate-800/40 min-w-[120px]">
              <Gauge className={`w-6 h-6 ${
                activeProcessingComplaint?.riskScore && activeProcessingComplaint.riskScore > 85 ? "text-red-500 animate-pulse" : "text-amber-500"
              }`} />
              <div className="text-center">
                <span className="text-lg font-mono font-black tracking-tight">
                  {activeProcessingComplaint?.riskScore || 0}
                </span>
                <span className="text-slate-500 text-[10px] block font-mono">RISK SCORE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real-Time Complaint Feed (Interactive Table / Scrolling list) */}
      <div className={`p-5 rounded-xl border ${
        isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800/60 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-blue-500 animate-pulse" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Real-Time Complaint Ingress Feed</h3>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-1 rounded">
            Ingress Queue: <span className="text-emerald-500 font-bold">MONITORING</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold text-[10px] uppercase tracking-wider">
                <th className="py-2.5 px-3">Complaint ID</th>
                <th className="py-2.5 px-3">Citizen Name</th>
                <th className="py-2.5 px-3">Fraud Type</th>
                <th className="py-2.5 px-3">Associated Bank</th>
                <th className="py-2.5 px-3">Loss Amount</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3 text-center">Risk Level</th>
                <th className="py-2.5 px-3">Action Status</th>
                <th className="py-2.5 px-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
              {complaints.slice(0, 6).map((comp, idx) => {
                // Flash the very first row if AI pipeline is running or newly generated
                const isNewestAndProcessing = idx === 0 && aiProcessingState;
                return (
                  <tr 
                    key={comp.id} 
                    className={`transition-colors duration-300 ${
                      isNewestAndProcessing 
                        ? "bg-blue-600/5 hover:bg-blue-600/10 text-blue-300 border-l-2 border-blue-500" 
                        : isDarkMode ? "hover:bg-slate-800/20 text-slate-300" : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <td className="py-3 px-3 font-bold text-blue-400">{comp.id}</td>
                    <td className="py-3 px-3 font-sans font-medium">{comp.citizenName}</td>
                    <td className="py-3 px-3 font-sans truncate max-w-[150px]">{comp.fraudType}</td>
                    <td className="py-3 px-3 font-sans">{comp.bankName}</td>
                    <td className="py-3 px-3 font-bold text-red-400">₹{comp.amount.toLocaleString()}</td>
                    <td className="py-3 px-3 font-sans">{comp.location}</td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wide ${
                        comp.riskLevel === RiskLevel.CRITICAL 
                          ? "bg-red-500/10 text-red-400 border border-red-500/20" 
                          : comp.riskLevel === RiskLevel.HIGH 
                            ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" 
                            : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                      }`}>
                        {comp.riskLevel}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-sans">
                      <span className={`flex items-center gap-1.5 text-[10px] ${
                        comp.status === "Case Created" 
                          ? "text-emerald-400 font-semibold" 
                          : "text-amber-400"
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          comp.status === "Case Created" ? "bg-emerald-500" : "bg-amber-500 animate-pulse"
                        }`}></span>
                        {comp.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right text-[10px] text-slate-500">
                      {new Date(comp.timestamp).toLocaleTimeString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Embedded Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Chart 1: Fraud Types Distribution */}
        <div className={`p-5 rounded-xl border flex flex-col h-80 ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Fraud Types Breakdown</h4>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={FRAUD_TYPES_DIST}
                  cx="50%"
                  cy="45%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {FRAUD_TYPES_DIST.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? "#0f172a" : "#ffffff", 
                    borderColor: isDarkMode ? "#1e293b" : "#e2e8f0" 
                  }} 
                />
                <Legend 
                  layout="horizontal" 
                  verticalAlign="bottom" 
                  align="center"
                  wrapperStyle={{ fontSize: "9px", fontFamily: "sans-serif" }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Complaints by State */}
        <div className={`p-5 rounded-xl border flex flex-col h-80 ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">State-Wise Distribution</h4>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={STATE_WISE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="state" tick={{ fontSize: 9 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <YAxis tick={{ fontSize: 9 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? "#0f172a" : "#ffffff", 
                    borderColor: isDarkMode ? "#1e293b" : "#e2e8f0" 
                  }} 
                />
                <Bar dataKey="complaints" name="Complaints Filed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="active" name="Active Case Files" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Bank-wise Loss Metrics */}
        <div className={`p-5 rounded-xl border flex flex-col h-80 ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Bank-wise Incidents</h4>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BANK_WISE_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis type="number" tick={{ fontSize: 9 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 8 }} width={90} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? "#0f172a" : "#ffffff", 
                    borderColor: isDarkMode ? "#1e293b" : "#e2e8f0" 
                  }} 
                />
                <Bar dataKey="count" name="Reported Incidents" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
