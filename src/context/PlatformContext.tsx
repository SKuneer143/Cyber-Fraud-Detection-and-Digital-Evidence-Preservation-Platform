import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { Complaint, Case, Evidence, AuditLog, AIProcessingState, CaseStatus, RiskLevel, FraudType } from "../types";
import { 
  INITIAL_COMPLAINTS, 
  INITIAL_CASES, 
  INITIAL_EVIDENCE, 
  INITIAL_AUDIT_LOGS, 
  generateMockComplaint, 
  generateMockEvidence,
  OFFICERS
} from "../data";

interface PlatformContextProps {
  currentView: number; // 1 to 8
  setCurrentView: (view: number) => void;
  complaints: Complaint[];
  addComplaint: (complaint: Complaint) => void;
  cases: Case[];
  setCases: React.Dispatch<React.SetStateAction<Case[]>>;
  updateCaseStatus: (caseId: string, status: CaseStatus) => void;
  evidenceList: Evidence[];
  addEvidence: (evidence: Evidence) => void;
  auditLogs: AuditLog[];
  addAuditLog: (log: AuditLog) => void;
  selectedEvidenceId: string | null;
  setSelectedEvidenceId: (id: string | null) => void;
  selectedCaseId: string | null;
  setSelectedCaseId: (id: string | null) => void;
  aiProcessingState: AIProcessingState | null;
  setAiProcessingState: React.Dispatch<React.SetStateAction<AIProcessingState | null>>;
  notifications: { id: string; title: string; message: string; time: string; read: boolean }[];
  clearNotifications: () => void;
  markNotificationRead: (id: string) => void;
  isSimulating: boolean;
  setIsSimulating: (simulating: boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (darkMode: boolean) => void;
  triggerAIInvestigation: (complaintId: string) => void;
}

const PlatformContext = createContext<PlatformContextProps | undefined>(undefined);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<number>(1);
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [cases, setCases] = useState<Case[]>(INITIAL_CASES);
  const [evidenceList, setEvidenceList] = useState<Evidence[]>(INITIAL_EVIDENCE);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  
  const [selectedEvidenceId, setSelectedEvidenceId] = useState<string | null>("EVID-002");
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>("CASE-2026-502");
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  
  const [aiProcessingState, setAiProcessingState] = useState<AIProcessingState | null>(null);
  const [notifications, setNotifications] = useState<
    { id: string; title: string; message: string; time: string; read: boolean }[]
  >([
    {
      id: "notif-1",
      title: "Evidence Ledger Anchor Successful",
      message: "SHA-256 for EVID-001 has been locked and verified in the Government Ledger.",
      time: "2 mins ago",
      read: false
    },
    {
      id: "notif-2",
      title: "High Risk Incident Alert",
      message: "AI classified COMP-2026-1049 as HIGH RISK. Instant routed to SI Amit Sharma.",
      time: "10 mins ago",
      read: false
    }
  ]);

  const complaintIdIndexRef = useRef<number>(1);
  const activeProcessingRef = useRef<boolean>(false);

  // Notification helper
  const triggerNotification = (title: string, message: string) => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      title,
      message,
      time: "Just Now",
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const clearNotifications = () => setNotifications([]);
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addComplaint = (complaint: Complaint) => {
    setComplaints(prev => [complaint, ...prev]);
  };

  const addEvidence = (evidence: Evidence) => {
    setEvidenceList(prev => [evidence, ...prev]);
  };

  const addAuditLog = (log: AuditLog) => {
    setAuditLogs(prev => [log, ...prev]);
  };

  const updateCaseStatus = (caseId: string, status: CaseStatus) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        const timestamp = new Date().toISOString();
        const actionLog: AuditLog = {
          id: `LOG-${Math.floor(92800 + Math.random() * 500)}`,
          timestamp,
          actor: c.assignedOfficer || "System Kernel",
          action: `Case status updated to ${status}`,
          module: "Investigator Workspace",
          ipAddress: "10.128.4.15",
          hash: `al_${Math.random().toString(16).substring(2, 12)}`
        };
        addAuditLog(actionLog);

        return {
          ...c,
          status,
          lastActivityAt: timestamp,
          timeline: [
            {
              timestamp,
              title: `Case Status Updated: ${status}`,
              description: `Case moved to state '${status}' by assigned investigator.`,
              actor: c.assignedOfficer,
              type: "officer" as const
            },
            ...c.timeline
          ]
        };
      }
      return c;
    }));
  };

  // AI Pipeline Execution Simulation
  const triggerAIInvestigation = (complaintId: string) => {
    const targetComp = complaints.find(c => c.id === complaintId);
    if (!targetComp) return;

    // Reset processing state
    setAiProcessingState({
      complaintId,
      stage: "received",
      progress: 5,
      logs: ["Incoming cyber complaint payload parsed successfully."],
      stagesTime: { received: "0.2s" }
    });

    activeProcessingRef.current = true;
  };

  // Handle AI pipeline transition increments
  useEffect(() => {
    if (!aiProcessingState || aiProcessingState.stage === "completed") return;

    const stages: { stage: AIProcessingState["stage"]; progress: number; log: string }[] = [
      { stage: "received", progress: 5, log: "Raw Complaint payload verified against UIDAI & Citizen Registry." },
      { stage: "ocr", progress: 12, log: "OCR scanning attachment content. Extracted structured invoice fields." },
      { stage: "evidence_validation", progress: 20, log: "Evidence structural check completed. Exponent parameters validated." },
      { stage: "metadata", progress: 28, log: "EXIF parsing active. Device profile: Android Secure Sandbox detected. Location tagged." },
      { stage: "sha256", progress: 36, log: "Locking evidence hash block. Generated cryptographic SHA-256 token." },
      { stage: "timestamp", progress: 45, log: "UTC Time Anchor authenticated. Anchoring evidence into secure state archive." },
      { stage: "classification", progress: 54, log: "AI Classification completed. Vector matched scam signatures of Jamtara syndicate." },
      { stage: "risk_score", progress: 62, log: `Dynamic Risk assessment complete. Calculated Risk Score: ${complaints.find(c => c.id === aiProcessingState.complaintId)?.riskScore || 85}.` },
      { stage: "duplicate", progress: 70, log: "Graph cluster comparison checked. 0 duplicates found in active 72h window." },
      { stage: "repository", progress: 78, log: "Archiving structural artifacts in secure air-gapped Enclave container." },
      { stage: "priority", progress: 85, log: "Heuristics complete. Priority assigned: HIGH based on financial loss thresholds." },
      { stage: "assigned", progress: 92, log: "Investigator assigned automatically. Notice transmitted to SI Amit Sharma." },
      { stage: "report", progress: 98, log: "Pre-populated Court Case File template compiled. Chain of Custody locked." },
      { stage: "completed", progress: 100, log: "Intelligent Investigation Engine pipeline processing completed successfully." }
    ];

    const currentIdx = stages.findIndex(s => s.stage === aiProcessingState.stage);
    if (currentIdx === -1 || currentIdx === stages.length - 1) return;

    const timer = setTimeout(() => {
      const nextStage = stages[currentIdx + 1];
      const timeTaken = (Math.random() * 0.4 + 0.1).toFixed(2) + "s";

      setAiProcessingState(prev => {
        if (!prev) return null;
        return {
          ...prev,
          stage: nextStage.stage,
          progress: nextStage.progress,
          logs: [...prev.logs, nextStage.log],
          stagesTime: {
            ...prev.stagesTime,
            [nextStage.stage]: timeTaken
          }
        };
      });

      // Execute side-effects on complete
      if (nextStage.stage === "completed") {
        activeProcessingRef.current = false;
        
        // Find corresponding complaint and update it to "Case Created"
        setComplaints(prev => prev.map(c => c.id === aiProcessingState.complaintId ? { ...c, status: "Case Created" } : c));
        
        const comp = complaints.find(c => c.id === aiProcessingState.complaintId);
        if (comp) {
          // Generate new corresponding Evidence
          const newEvIndex = complaintIdIndexRef.current;
          const newEvidence = generateMockEvidence(comp.id, comp.citizenName, newEvIndex);
          addEvidence(newEvidence);

          // Random Officer
          const randomOfficer = OFFICERS[Math.floor(Math.random() * OFFICERS.length)];

          // Provision Case
          const newCase: Case = {
            id: `CASE-2026-${500 + newEvIndex}`,
            complaintId: comp.id,
            citizenName: comp.citizenName,
            fraudAmount: comp.amount,
            riskLevel: comp.riskLevel,
            assignedOfficer: randomOfficer.name,
            assignedOfficerId: randomOfficer.id,
            status: CaseStatus.ASSIGNED,
            evidenceCount: 1,
            priority: comp.riskLevel === RiskLevel.CRITICAL ? "Immediate" : comp.riskLevel === RiskLevel.HIGH ? "High" : "Medium",
            createdAt: new Date().toISOString(),
            lastActivityAt: new Date().toISOString(),
            timeline: [
              {
                timestamp: new Date().toISOString(),
                title: "AI Investigation Process Complete",
                description: "Digital evidence validated, SHA-256 anchored, and Case formally routed to investigator.",
                actor: "Intelligent Investigation Engine",
                type: "ai"
              },
              {
                timestamp: new Date().toISOString(),
                title: "Case Created & Assigned",
                description: `Routed to ${randomOfficer.rank} ${randomOfficer.name} based on workload score.`,
                actor: "System Kernel Router",
                type: "system"
              }
            ],
            notes: [],
            digitalSignatures: [
              {
                actor: randomOfficer.name,
                timestamp: new Date().toISOString(),
                action: "Officer Assignment Acceptance",
                hash: `dsig_${500 + newEvIndex}_${randomOfficer.id}`
              }
            ]
          };

          setCases(prev => [newCase, ...prev]);

          // Create audit logs
          const audit: AuditLog = {
            id: `LOG-${Math.floor(92800 + Math.random() * 500)}`,
            timestamp: new Date().toISOString(),
            actor: "System Router",
            action: `Case ${newCase.id} created and evidence ${newEvidence.id} locked in secure enclave.`,
            module: "System Router",
            ipAddress: "127.0.0.1",
            hash: newEvidence.sha256.substring(0, 24)
          };
          addAuditLog(audit);

          triggerNotification("New Case Created", `Case ${newCase.id} automatically assigned to ${randomOfficer.name}.`);
        }
      }
    }, 1100); // 1.1 second per stage transition for clear visual pacing

    return () => clearTimeout(timer);
  }, [aiProcessingState]);

  // Global background simulator: Generates new citizen complaints every 24 seconds
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      if (activeProcessingRef.current) return; // Wait if already processing a complaint

      const nextIdx = complaintIdIndexRef.current + 1;
      complaintIdIndexRef.current = nextIdx;

      // 1. Create Complaint
      const newComp = generateMockComplaint(nextIdx);
      addComplaint(newComp);

      // Create initial audit for receipt
      const receiptAudit: AuditLog = {
        id: `LOG-${Math.floor(92800 + Math.random() * 500)}`,
        timestamp: new Date().toISOString(),
        actor: "Citizen Portal Portal",
        action: `Incoming complaint payload received: ${newComp.id}`,
        module: "Citizen Complaints",
        ipAddress: "192.168.12.110",
        hash: `al_rec_${Math.random().toString(16).substring(2, 12)}`
      };
      addAuditLog(receiptAudit);

      // Trigger Notification
      triggerNotification("New Complaint Submitted", `${newComp.citizenName} submitted a claim of ₹${newComp.amount.toLocaleString()}.`);

      // 2. Automatically trigger the AI Investigation Engine pipeline for it!
      triggerAIInvestigation(newComp.id);

    }, 25000); // Trigger every 25 seconds to keep the simulation lively but readable

    return () => clearInterval(interval);
  }, [isSimulating, complaints]);

  return (
    <PlatformContext.Provider value={{
      currentView,
      setCurrentView,
      complaints,
      addComplaint,
      cases,
      setCases,
      updateCaseStatus,
      evidenceList,
      addEvidence,
      auditLogs,
      addAuditLog,
      selectedEvidenceId,
      setSelectedEvidenceId,
      selectedCaseId,
      setSelectedCaseId,
      aiProcessingState,
      setAiProcessingState,
      notifications,
      clearNotifications,
      markNotificationRead,
      isSimulating,
      setIsSimulating,
      isDarkMode,
      setIsDarkMode,
      triggerAIInvestigation
    }}>
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error("usePlatform must be used within a PlatformProvider");
  }
  return context;
};
