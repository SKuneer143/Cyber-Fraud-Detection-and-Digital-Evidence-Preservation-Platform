export enum FraudType {
  FINANCIAL_FRAUD = "Financial Fraud",
  IDENTITY_THEFT = "Identity Theft",
  PHISHING = "Phishing / Social Engineering",
  MALWARE_RANSOMWARE = "Malware / Ransomware",
  ONLINE_SCAM = "Online Scam / E-Commerce",
  BUSINESS_EMAIL_COMPROMISE = "Business Email Compromise (BEC)",
  INVESTMENT_SCAM = "Crypto / Investment Fraud",
  OTHER = "Other Cyber Crime"
}

export enum CaseStatus {
  NEW = "New",
  ASSIGNED = "Assigned",
  EVIDENCE_REVIEW = "Evidence Review",
  INVESTIGATION = "Investigation",
  REPORT_GENERATION = "Report Generation",
  CLOSED = "Closed"
}

export enum RiskLevel {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
  CRITICAL = "Critical"
}

export enum EvidenceType {
  IMAGE = "Image / Screenshot",
  VIDEO = "Video Recording",
  AUDIO = "Audio File",
  PDF = "PDF Document",
  EMAIL = "Email Header / MSG",
  CHAT_EXPORT = "Chat Export (WhatsApp/Telegram)",
  BANK_STATEMENT = "Bank Statement",
  QR_CODE = "QR Code Image"
}

export interface Evidence {
  id: string;
  name: string;
  type: EvidenceType;
  size: string;
  sha256: string;
  uploadTime: string;
  integrityVerified: boolean;
  storageStatus: "Enclave" | "Cold Storage" | "Hot Tier";
  verificationStatus: "Verified" | "Failed" | "Pending";
  metadata: {
    deviceModel?: string;
    ownerName?: string;
    gpsCoordinates?: string;
    exifDate?: string;
    fileExtension?: string;
    bankName?: string;
    qrUrl?: string;
    suspiciousIndicators?: string[];
  };
  chainOfCustody: {
    timestamp: string;
    action: string;
    actorName: string;
    actorDesignation: string;
    signatureHash: string;
  }[];
}

export interface Complaint {
  id: string;
  citizenName: string;
  citizenPhone: string;
  citizenEmail: string;
  citizenIdType: string;
  citizenIdNumber: string;
  fraudType: FraudType;
  bankName: string;
  amount: number;
  incidentDate: string;
  location: string;
  description: string;
  riskScore: number; // 0 - 100
  riskLevel: RiskLevel;
  status: "Pending" | "In Review" | "Case Created" | "Rejected";
  timestamp: string;
  evidenceCount: number;
  attachedEvidenceIds: string[];
}

export interface Case {
  id: string;
  complaintId: string;
  citizenName: string;
  fraudAmount: number;
  riskLevel: RiskLevel;
  assignedOfficer: string;
  assignedOfficerId: string;
  status: CaseStatus;
  evidenceCount: number;
  priority: "Low" | "Medium" | "High" | "Immediate";
  createdAt: string;
  lastActivityAt: string;
  timeline: {
    timestamp: string;
    title: string;
    description: string;
    actor: string;
    type: "system" | "officer" | "ai";
  }[];
  notes: {
    id: string;
    author: string;
    timestamp: string;
    content: string;
  }[];
  digitalSignatures: {
    actor: string;
    timestamp: string;
    action: string;
    hash: string;
  }[];
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  module: string;
  ipAddress: string;
  hash: string;
}

export interface AIProcessingState {
  complaintId: string;
  stage:
    | "received"
    | "ocr"
    | "evidence_validation"
    | "metadata"
    | "sha256"
    | "timestamp"
    | "classification"
    | "risk_score"
    | "duplicate"
    | "repository"
    | "priority"
    | "assigned"
    | "report"
    | "completed";
  progress: number;
  logs: string[];
  stagesTime: Record<string, string>;
}
