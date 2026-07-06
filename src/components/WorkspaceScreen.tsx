import React, { useState } from "react";
import { usePlatform } from "../context/PlatformContext";
import { CaseStatus, RiskLevel, Case, Evidence } from "../types";
import { 
  Plus, 
  FolderLock, 
  FileText, 
  ShieldAlert, 
  CheckCircle, 
  Clock, 
  User, 
  DollarSign, 
  MessageSquare, 
  PenTool, 
  History, 
  ChevronRight, 
  AlertCircle,
  X,
  PlusCircle,
  Hash
} from "lucide-react";

export const WorkspaceScreen: React.FC = () => {
  const { 
    cases, 
    setCases, 
    updateCaseStatus, 
    evidenceList, 
    isDarkMode, 
    selectedCaseId, 
    setSelectedCaseId 
  } = usePlatform();

  const [activeTab, setActiveTab] = useState<"timeline" | "evidence" | "notes" | "signatures">("timeline");
  const [newNoteContent, setNewNoteContent] = useState("");

  const activeCase = cases.find((c) => c.id === selectedCaseId);

  // Kanban Columns
  const columns: { id: CaseStatus; label: string; color: string }[] = [
    { id: CaseStatus.NEW, label: "New Alerts", color: "border-t-2 border-t-blue-500 bg-blue-500/5" },
    { id: CaseStatus.ASSIGNED, label: "Assigned", color: "border-t-2 border-t-amber-500 bg-amber-500/5" },
    { id: CaseStatus.EVIDENCE_REVIEW, label: "Evidence Review", color: "border-t-2 border-t-purple-500 bg-purple-500/5" },
    { id: CaseStatus.INVESTIGATION, label: "Investigation", color: "border-t-2 border-t-red-500 bg-red-500/5" },
    { id: CaseStatus.REPORT_GENERATION, label: "Report Gen", color: "border-t-2 border-t-indigo-500 bg-indigo-500/5" },
    { id: CaseStatus.CLOSED, label: "Closed Case", color: "border-t-2 border-t-emerald-500 bg-emerald-500/5" }
  ];

  const getCaseByStatus = (status: CaseStatus) => {
    return cases.filter((c) => c.status === status);
  };

  const handleAddNote = () => {
    if (!newNoteContent.trim() || !activeCase) return;

    const timestamp = new Date().toISOString();
    const newNote = {
      id: `note-${Date.now()}`,
      author: "Shaik Abdul Muneer",
      timestamp,
      content: newNoteContent
    };

    setCases((prev) => 
      prev.map((c) => {
        if (c.id === activeCase.id) {
          return {
            ...c,
            notes: [...c.notes, newNote],
            lastActivityAt: timestamp,
            timeline: [
              {
                timestamp,
                title: "Analyst Note Appended",
                description: `Note added by Shaik Abdul Muneer (Digital Forensic Analyst): "${newNoteContent}"`,
                actor: "Shaik Abdul Muneer",
                type: "officer" as const
              },
              ...c.timeline
            ]
          };
        }
        return c;
      })
    );

    setNewNoteContent("");
  };

  const handleSignCase = () => {
    if (!activeCase) return;

    const timestamp = new Date().toISOString();
    const hexChars = "0123456789abcdef";
    let hash = "dsig_";
    for (let i = 0; i < 16; i++) {
      hash += hexChars[Math.floor(Math.random() * 16)];
    }

    const newSignature = {
      actor: "Shaik Abdul Muneer",
      timestamp,
      action: "Secure Case Timeline Sealed",
      hash
    };

    setCases((prev) => 
      prev.map((c) => {
        if (c.id === activeCase.id) {
          return {
            ...c,
            digitalSignatures: [...c.digitalSignatures, newSignature],
            lastActivityAt: timestamp,
            timeline: [
              {
                timestamp,
                title: "Digital Signature Attached",
                description: `Timeline ledger cryptographically locked by Shaik Abdul Muneer, Digital Forensic Analyst. Seal ID: ${hash}.`,
                actor: "Shaik Abdul Muneer",
                type: "officer" as const
              },
              ...c.timeline
            ]
          };
        }
        return c;
      })
    );
  };

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.CRITICAL: return "bg-red-500/10 text-red-400 border border-red-500/20";
      case RiskLevel.HIGH: return "bg-orange-500/10 text-orange-400 border border-orange-500/20";
      default: return "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20";
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 shrink-0 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Investigator Case Workspace</h2>
          <p className="text-xs text-slate-400 font-medium">
            Authorized portal for active cyber investigators. Change statuses, attach seals, and record logs.
          </p>
        </div>
      </div>

      {/* Main Kanban Board Layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-6 gap-4 overflow-x-auto pb-2">
        {columns.map((col) => {
          const colCases = getCaseByStatus(col.id);
          return (
            <div 
              key={col.id} 
              className={`p-3 rounded-xl border flex flex-col h-[480px] min-w-[220px] ${col.color} ${
                isDarkMode ? "border-slate-800/60" : "border-slate-200"
              }`}
            >
              <div className="flex justify-between items-center mb-3 shrink-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  {col.label}
                </span>
                <span className="text-[10px] font-mono font-bold bg-slate-950 px-1.5 py-0.5 rounded text-blue-400">
                  {colCases.length}
                </span>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                {colCases.length === 0 ? (
                  <div className="h-full border border-dashed border-slate-800/40 rounded-lg flex items-center justify-center p-4">
                    <span className="text-[10px] font-mono text-slate-600 uppercase">Queue Clear</span>
                  </div>
                ) : (
                  colCases.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => setSelectedCaseId(c.id)}
                      className={`p-3 rounded-lg border text-xs font-sans transition-all duration-150 cursor-pointer hover:-translate-y-0.5 relative group ${
                        selectedCaseId === c.id
                          ? "bg-blue-600/10 border-blue-500 text-blue-400"
                          : isDarkMode 
                            ? "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300" 
                            : "bg-white border-slate-200 hover:border-slate-300 text-slate-700 shadow-sm"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-blue-500 font-mono text-[11px]">{c.id}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase ${getRiskColor(c.riskLevel)}`}>
                          {c.riskLevel}
                        </span>
                      </div>

                      <p className="font-bold text-slate-200 leading-tight mb-2 truncate">{c.citizenName}</p>

                      <div className="flex justify-between font-mono text-[9px] text-slate-500 mb-2 border-b border-slate-950/40 pb-2">
                        <span>LOSS VALUE:</span>
                        <span className="text-red-400 font-bold">₹{c.fraudAmount.toLocaleString()}</span>
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span className="truncate pr-1 font-medium">{c.assignedOfficer.split(" ").slice(-1)[0]}</span>
                        <span className="text-[9px] font-mono bg-slate-950 px-1 py-0.5 rounded text-indigo-400">
                          {c.evidenceCount} HASHED
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Case Details Expandable Split Panel Drawer */}
      {activeCase && (
        <div className={`p-5 rounded-xl border flex flex-col lg:flex-row gap-6 shrink-0 h-[260px] ${
          isDarkMode ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
        }`}>
          {/* Header info & action selectors */}
          <div className="lg:w-1/3 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800/80 pr-6 shrink-0">
            <div className="space-y-1">
              <div className="flex justify-between items-start">
                <h4 className="text-sm font-black text-slate-100 flex items-center gap-1.5">
                  <FolderLock className="w-4 h-4 text-blue-500" /> Case {activeCase.id}
                </h4>
                <button 
                  onClick={() => setSelectedCaseId(null)} 
                  className="text-slate-500 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[11px] text-slate-400">Complainant: <span className="text-slate-200 font-bold">{activeCase.citizenName}</span></p>
            </div>

            {/* Change Case Status Selector */}
            <div className="space-y-1.5 my-3">
              <label className="text-[9px] font-mono font-bold text-slate-500 block uppercase">Transition Status Queue:</label>
              <select
                value={activeCase.status}
                onChange={(e) => updateCaseStatus(activeCase.id, e.target.value as CaseStatus)}
                className="w-full px-2.5 py-1.5 rounded border text-[11px] bg-slate-950 border-slate-800 text-slate-200 font-mono"
              >
                {Object.values(CaseStatus).map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span>PRIORITY:</span>
              <span className="text-red-400 font-extrabold uppercase">{activeCase.priority}</span>
            </div>
          </div>

          {/* Tabbed view: Notes, History, Evidence, Signatures */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex border-b border-slate-800 pb-2 gap-4 text-xs shrink-0 font-mono">
              {[
                { id: "timeline", label: "TIMELINE LOGS" },
                { id: "evidence", label: "FORENSIC CODES" },
                { id: "notes", label: "OFFICER NOTES" },
                { id: "signatures", label: "DIGITAL SEALS" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`font-bold transition-colors pb-1 ${
                    activeTab === tab.id ? "text-blue-500 border-b-2 border-blue-500" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto pt-3 text-xs">
              {/* Timeline tab */}
              {activeTab === "timeline" && (
                <div className="space-y-3 font-mono text-[10px]">
                  {activeCase.timeline.map((tm, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-slate-500 shrink-0">[{new Date(tm.timestamp).toLocaleTimeString()}]</span>
                      <p className="text-slate-300">
                        <span className="text-blue-400 font-bold">{tm.actor}:</span> {tm.title} - {tm.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Notes tab */}
              {activeTab === "notes" && (
                <div className="space-y-3 h-full flex flex-col justify-between">
                  <div className="space-y-2 overflow-y-auto max-h-[100px] pr-1">
                    {activeCase.notes.length === 0 ? (
                      <span className="text-[10px] font-mono text-slate-600 uppercase">No file entries recorded.</span>
                    ) : (
                      activeCase.notes.map((nt) => (
                        <div key={nt.id} className="p-2 bg-slate-950 rounded border border-slate-900 leading-normal">
                          <div className="flex justify-between text-[8px] text-slate-500 font-mono mb-0.5">
                            <span>{nt.author}</span>
                            <span>{new Date(nt.timestamp).toLocaleTimeString()}</span>
                          </div>
                          <p className="text-slate-300 font-sans">{nt.content}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="flex gap-2 items-center shrink-0">
                    <input
                      type="text"
                      placeholder="Record chronological case note..."
                      value={newNoteContent}
                      onChange={(e) => setNewNoteContent(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded border text-xs outline-none bg-slate-950 border-slate-800 text-slate-200"
                    />
                    <button 
                      onClick={handleAddNote}
                      className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs"
                    >
                      Record Note
                    </button>
                  </div>
                </div>
              )}

              {/* Evidence list tab */}
              {activeTab === "evidence" && (
                <div className="grid grid-cols-2 gap-2 max-h-[130px] overflow-y-auto">
                  {evidenceList.map((ev) => (
                    <div key={ev.id} className="p-2 rounded bg-slate-950 border border-slate-900 font-mono text-[10px] flex justify-between items-center">
                      <span className="truncate pr-2 font-bold text-slate-300">{ev.name}</span>
                      <span className="text-blue-500 font-bold shrink-0">{ev.id}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Signatures tab */}
              {activeTab === "signatures" && (
                <div className="space-y-3 h-full flex flex-col justify-between">
                  <div className="space-y-1.5 overflow-y-auto max-h-[100px] pr-1">
                    {activeCase.digitalSignatures.length === 0 ? (
                      <span className="text-[10px] font-mono text-slate-600 uppercase">No crypt locks attached.</span>
                    ) : (
                      activeCase.digitalSignatures.map((ds, idx) => (
                        <div key={idx} className="p-1.5 bg-slate-950 rounded border border-slate-900 flex justify-between font-mono text-[9px] text-slate-400">
                          <span>{ds.actor} sealed timeline:</span>
                          <span className="text-emerald-400 font-bold">{ds.hash}</span>
                        </div>
                      ))
                    )}
                  </div>
                  <button 
                    onClick={handleSignCase}
                    className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <PenTool className="w-3.5 h-3.5" /> Attach Digitally Certified Signature
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
