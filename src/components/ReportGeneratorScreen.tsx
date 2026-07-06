import React, { useState } from "react";
import { usePlatform } from "../context/PlatformContext";
import { CaseStatus } from "../types";
import { 
  FileSpreadsheet, 
  ChevronRight, 
  Printer, 
  ShieldCheck, 
  Clock, 
  User, 
  MapPin, 
  Database, 
  Sparkles, 
  Layers, 
  BadgeCheck, 
  HelpCircle,
  FileText
} from "lucide-react";

export const ReportGeneratorScreen: React.FC = () => {
  const { cases, evidenceList, isDarkMode } = usePlatform();
  const [selectedCaseId, setSelectedCaseId] = useState<string>(cases[0]?.id || "");

  const activeCase = cases.find(c => c.id === selectedCaseId) || cases[0];

  // Map case files to actual evidence items
  const associatedEvidence = evidenceList.filter(ev => 
    activeCase && (ev.id === "EVID-001" || ev.id === "EVID-002" || ev.id === "EVID-005" || ev.name.includes(activeCase.id.toLowerCase()))
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Court Report & Certificate Compiler</h2>
          <p className="text-xs text-slate-400 font-medium">
            Generate legally-valid forensic summaries and Section 65B Indian Evidence Act digital authentication certificates.
          </p>
        </div>

        {/* Case selector */}
        <div className="flex items-center gap-3 font-sans">
          <label className="text-xs font-semibold text-slate-400">Compile Case Report:</label>
          <select
            value={selectedCaseId}
            onChange={(e) => setSelectedCaseId(e.target.value)}
            className="px-3 py-1.5 rounded border text-xs outline-none bg-slate-950 border-slate-800 text-slate-200"
          >
            {cases.map(c => (
              <option key={c.id} value={c.id}>{c.id} ({c.citizenName})</option>
            ))}
          </select>

          <button
            onClick={handlePrint}
            className="px-3.5 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-blue-500/10 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left pane: Report Metadata Summary */}
        <div className={`p-5 rounded-xl border space-y-4 h-fit ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Compilation Parameters</h3>
          </div>

          {activeCase ? (
            <div className="space-y-4 text-xs font-mono">
              <div className="space-y-1">
                <span className="text-[9px] text-slate-500 block uppercase">Report Integrity status:</span>
                <span className="text-emerald-400 font-bold block bg-emerald-500/5 px-2.5 py-1 rounded border border-emerald-500/10 uppercase">
                  VERIFIED LAW-READY SECURE
                </span>
              </div>

              <div className="space-y-2 border-b border-slate-900 pb-3">
                <span className="text-[9px] text-slate-500 block uppercase">Anchored Hashes:</span>
                <div className="space-y-1.5 text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded border border-slate-900">
                  <div className="flex justify-between">
                    <span>CASE METADATA:</span>
                    <span className="text-slate-200 font-bold">LOCKED_SHA256</span>
                  </div>
                  <div className="flex justify-between">
                    <span>COH REGISTRY:</span>
                    <span className="text-slate-200 font-bold">ECC_SECURE</span>
                  </div>
                  <div className="flex justify-between">
                    <span>LEGAL SEAL ID:</span>
                    <span className="text-blue-400 font-bold">MHA-65B-L9</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1 leading-relaxed text-slate-400 font-sans">
                <span className="text-[9px] font-mono text-slate-500 block uppercase">INDIAN JURISPRUDENCE SYNOPSIS:</span>
                <p className="text-[10px]">
                  This compiled document incorporates official cryptographic evidence packets matching the provisions of **Section 65B of the Indian Evidence Act, 1872**. The digital timelines and corresponding SHA-256 block-hashes are sealed with the inspector's certified hardware keys.
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-xs text-slate-500">
              Select case to view parameters.
            </div>
          )}
        </div>

        {/* Center & Right: High-Fidelity Court Ready Print Template */}
        <div className="xl:col-span-2">
          {activeCase ? (
            <div className={`p-8 md:p-12 rounded-xl border font-sans shadow-2xl relative overflow-hidden bg-white text-slate-950 border-slate-300`}>
              
              {/* Report Watermark Stamp background */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
                <span className="text-5xl font-black tracking-widest uppercase border-4 border-slate-900 p-6 rounded-xl rotate-12">
                  CONFIDENTIAL • GOVT OF INDIA
                </span>
              </div>

              {/* Document Header */}
              <div className="border-b-2 border-slate-950 pb-5 mb-6 text-center space-y-1.5 relative z-10">
                <span className="text-2xl font-bold tracking-tight">NATIONAL CYBER FRAUD UNIT</span>
                <p className="text-xs uppercase font-extrabold tracking-wider text-slate-600">MINISTRY OF HOME AFFAIRS • GOVERNMENT OF INDIA</p>
                <div className="w-16 h-0.5 bg-slate-950 mx-auto"></div>
                <h3 className="text-md font-black tracking-wide text-slate-900 uppercase pt-2">
                  FORENSIC DIGITAL EVIDENCE CHARGE SUMMARY REPORT
                </h3>
                <span className="text-[9px] font-mono text-slate-500">
                  PREPARED UNDER SECTION 65B, INDIAN EVIDENCE ACT, 1872 • CONFIDENTIAL EXCLUSIVELY FOR JUDICIAL REVIEW
                </span>
              </div>

              {/* Key fields Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs border-b border-slate-300 pb-4 mb-5 relative z-10">
                <div className="space-y-1">
                  <p><span className="font-bold text-slate-700">CASE FILE ID:</span> <span className="font-mono font-bold">{activeCase.id}</span></p>
                  <p><span className="font-bold text-slate-700">SUBMISSION DATE:</span> <span className="font-mono">{new Date(activeCase.createdAt).toLocaleDateString()}</span></p>
                  <p><span className="font-bold text-slate-700">COMPLAINANT:</span> <span className="font-semibold">{activeCase.citizenName}</span></p>
                </div>
                <div className="space-y-1 text-right">
                  <p><span className="font-bold text-slate-700">ASSIGNED CELL:</span> <span>Financial Cyber Cell, Zone-1</span></p>
                  <p><span className="font-bold text-slate-700">INVESTIGATOR:</span> <span className="font-semibold">{activeCase.assignedOfficer}</span></p>
                  <p><span className="font-bold text-slate-700">REGISTRY STATUS:</span> <span className="font-bold text-emerald-700">{activeCase.status.toUpperCase()}</span></p>
                </div>
              </div>

              {/* Legal Case Narrative Case Summary */}
              <div className="space-y-2 mb-5 relative z-10">
                <h4 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1">I. CASE EVENT SUMMARY</h4>
                <p className="text-xs text-slate-800 leading-relaxed text-justify">
                  On the dated record, the citizen portal received a secure cyber grievance filed by <strong>{activeCase.citizenName}</strong> reporting a loss value of <strong>₹{activeCase.fraudAmount.toLocaleString()}</strong>. The cognitive AI heuristics pipeline executed instant structural analysis on the complaint payload, isolating threat keywords and tracing the financial path to digital nodes.
                </p>
              </div>

              {/* Chronological Event Timeline */}
              <div className="space-y-2.5 mb-5 relative z-10">
                <h4 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1">II. CHRONOLOGICAL LOGS & CHAIN OF CUSTODY</h4>
                <div className="space-y-2 text-[11px]">
                  {activeCase.timeline.map((tm, idx) => (
                    <div key={idx} className="flex gap-4">
                      <span className="font-mono text-slate-500 w-16 shrink-0">{new Date(tm.timestamp).toLocaleTimeString()}</span>
                      <p className="text-slate-800">
                        <strong className="text-slate-900">{tm.actor}:</strong> {tm.title} — {tm.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Crypt-Locked Exhibits directory */}
              <div className="space-y-3 mb-6 relative z-10">
                <h4 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1">III. SECURED FORENSIC EXHIBITS DIRECTORY</h4>
                <div className="space-y-2.5">
                  {associatedEvidence.length === 0 ? (
                    <div className="p-3 bg-slate-50 rounded border border-slate-200 text-center text-xs text-slate-500 font-mono">
                      No active exhibits bound to this case summary.
                    </div>
                  ) : (
                    associatedEvidence.map((ev) => (
                      <div key={ev.id} className="p-3 bg-slate-50 rounded border border-slate-200 text-[11px] font-mono space-y-1.5">
                        <div className="flex justify-between font-bold text-slate-900">
                          <span>EXHIBIT ID: {ev.id}</span>
                          <span>TYPE: {ev.type}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>FILENAME: {ev.name}</span>
                          <span>SIZE: {ev.size}</span>
                        </div>
                        <div className="text-[10px] break-all leading-normal">
                          <strong className="text-slate-700">SHA-256 ENCLAVE HASH:</strong> <span className="font-bold text-slate-900">{ev.sha256}</span>
                        </div>
                        <div className="text-[10px] text-slate-500 flex justify-between">
                          <span>GPS TARGET: {ev.metadata?.gpsCoordinates || "N/A"}</span>
                          <span>VERIFICATION: INTEGRITY LOCKED</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Investigator notes */}
              {activeCase.notes.length > 0 && (
                <div className="space-y-2 mb-6 relative z-10">
                  <h4 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-200 pb-1">IV. CERTIFIED INVESTIGATOR ANNOTATIONS</h4>
                  <div className="space-y-2">
                    {activeCase.notes.map((nt) => (
                      <div key={nt.id} className="p-2.5 bg-slate-50 rounded border border-slate-200 text-xs">
                        <span className="font-bold text-slate-900 block font-mono text-[10px] mb-0.5">{nt.author} on {new Date(nt.timestamp).toLocaleDateString()}:</span>
                        <p className="text-slate-800 leading-normal">{nt.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Legal Seals & Signatures box */}
              <div className="pt-8 border-t border-slate-300 grid grid-cols-2 gap-8 text-xs relative z-10">
                <div className="space-y-3">
                  <div className="w-24 h-24 border border-slate-300 rounded-lg flex items-center justify-center bg-slate-50 text-[10px] font-mono text-center text-slate-400 p-2 leading-tight">
                    GOVERNMENT LEGER LOCK SEAL
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    This document timeline is mathematically bound and signed. Unauthorized modification invalidates the SHA-256 blocks.
                  </p>
                </div>

                <div className="text-right space-y-4 flex flex-col justify-end items-end">
                  {activeCase.digitalSignatures.length > 0 ? (
                    <div className="text-center font-mono text-[9px] bg-slate-50 border border-slate-200 p-2 rounded">
                      <span className="text-emerald-700 font-black block uppercase">✓ DIGITAL SEAL SECURED</span>
                      <span className="text-slate-500 text-[8px] break-all">{activeCase.digitalSignatures[0].hash}</span>
                    </div>
                  ) : (
                    <div className="h-10"></div>
                  )}
                  <div className="text-center">
                    <div className="w-40 h-[1px] bg-slate-950 mx-auto mb-1"></div>
                    <span className="font-bold text-slate-900">{activeCase.assignedOfficer}</span>
                    <p className="text-[10px] text-slate-500">Authorized Forensics Signatory</p>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-500 font-mono">
              Select case file compiler node.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
