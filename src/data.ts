import { Complaint, Case, Evidence, AuditLog, FraudType, RiskLevel, CaseStatus, EvidenceType } from "./types";

export const OFFICERS = [
  { id: "OFF-201", name: "Inspector Rajesh Kumar", rank: "Senior Cyber Investigator", dept: "National Cyber Crime Cell" },
  { id: "OFF-202", name: "Shaik Abdul Muneer", rank: "Digital Forensic Analyst & Assistant Professor", dept: "Aditya University" },
  { id: "OFF-203", name: "Sub-Inspector Amit Sharma", rank: "Evidence Specialist", dept: "Cyber Crime Unit, Zone-1" },
  { id: "OFF-204", name: "Dr. Priyesh Patel", rank: "Forensic Analyst Director", dept: "Digital Forensics Lab" },
  { id: "OFF-205", name: "Inspector Kavitha Rao", rank: "Cyber Intelligence Officer", dept: "Financial Crimes Division" }
];

export const INITIAL_EVIDENCE: Evidence[] = [
  {
    id: "EVID-001",
    name: "whatsapp_chat_threat_export.txt",
    type: EvidenceType.CHAT_EXPORT,
    size: "45 KB",
    sha256: "8f7c9e10a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9",
    uploadTime: "2026-07-06T08:15:00-07:00",
    integrityVerified: true,
    storageStatus: "Enclave",
    verificationStatus: "Verified",
    metadata: {
      deviceModel: "OnePlus 11 5G",
      ownerName: "Aarav Mehta (Victim)",
      gpsCoordinates: "19.0760° N, 72.8777° E (Mumbai)",
      exifDate: "2026-07-06T08:10:22-07:00",
      fileExtension: ".txt",
      suspiciousIndicators: ["Urgent threat language", "Request for immediate IMPS transfer", "Malicious UPI link"]
    },
    chainOfCustody: [
      {
        timestamp: "2026-07-06T08:15:00-07:00",
        action: "Citizen Submission via Portal",
        actorName: "Aarav Mehta",
        actorDesignation: "Citizen Reporter",
        signatureHash: "sig_e10a2b3c4d5e6f7a8b9c"
      },
      {
        timestamp: "2026-07-06T08:15:05-07:00",
        action: "Automated Evidence Validation & Integrity Hash Locked",
        actorName: "Platform Secure Node",
        actorDesignation: "System Kernel",
        signatureHash: "sig_8b9c0d1e2f3a4b5c6d7e"
      }
    ]
  },
  {
    id: "EVID-002",
    name: "bank_receipt_fake_imps.png",
    type: EvidenceType.IMAGE,
    size: "1.2 MB",
    sha256: "3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e10a2b3c4d5e6f7a8b9c0d1e2f3a4b5",
    uploadTime: "2026-07-06T07:22:10-07:00",
    integrityVerified: true,
    storageStatus: "Enclave",
    verificationStatus: "Verified",
    metadata: {
      deviceModel: "iPhone 15 Pro",
      ownerName: "Pooja Hegde (Victim)",
      gpsCoordinates: "12.9716° N, 77.5946° E (Bengaluru)",
      exifDate: "2026-07-05T21:40:11-07:00",
      fileExtension: ".png",
      bankName: "State Bank of India",
      suspiciousIndicators: ["Altered transaction ID", "Modified font alignment in amount field", "Invalid IFSC checksum"]
    },
    chainOfCustody: [
      {
        timestamp: "2026-07-06T07:22:10-07:00",
        action: "Citizen Submission via Portal",
        actorName: "Pooja Hegde",
        actorDesignation: "Citizen Reporter",
        signatureHash: "sig_3c4d5e6f7a8b9c0d1e2f"
      },
      {
        timestamp: "2026-07-06T07:22:15-07:00",
        action: "Automated Evidence Validation & Integrity Hash Locked",
        actorName: "Platform Secure Node",
        actorDesignation: "System Kernel",
        signatureHash: "sig_a0b1c2d3e4f5a6b7c8d9"
      },
      {
        timestamp: "2026-07-06T08:30:00-07:00",
        action: "Forensic Extraction of EXIF Metadata",
        actorName: "Sub-Inspector Amit Sharma",
        actorDesignation: "Evidence Specialist",
        signatureHash: "sig_e8f9a0b1c2d3e4f5a6b7"
      }
    ]
  },
  {
    id: "EVID-003",
    name: "qr_code_scam_sticker.jpg",
    type: EvidenceType.QR_CODE,
    size: "680 KB",
    sha256: "7e8f9a0b1c2d3e4f5a6b7c8d9e10a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9",
    uploadTime: "2026-07-06T06:10:00-07:00",
    integrityVerified: true,
    storageStatus: "Enclave",
    verificationStatus: "Verified",
    metadata: {
      deviceModel: "Samsung Galaxy S23 Ultra",
      ownerName: "Sub-Inspector Amit Sharma",
      gpsCoordinates: "28.6139° N, 77.2090° E (New Delhi)",
      exifDate: "2026-07-06T05:55:00-07:00",
      fileExtension: ".jpg",
      qrUrl: "upi://pay?pa=paytm-scammer@paytm&pn=RefundCell&am=49999&cu=INR",
      suspiciousIndicators: ["UPI payload contains hidden pre-set amount", "Phishing merchant name 'RefundCell'"]
    },
    chainOfCustody: [
      {
        timestamp: "2026-07-06T06:10:00-07:00",
        action: "Field Seizure & Safe Upload",
        actorName: "Sub-Inspector Amit Sharma",
        actorDesignation: "Evidence Specialist",
        signatureHash: "sig_7e8f9a0b1c2d3e4f5a6b"
      },
      {
        timestamp: "2026-07-06T06:10:04-07:00",
        action: "Automated Integrity Hash Secured",
        actorName: "Platform Secure Node",
        actorDesignation: "System Kernel",
        signatureHash: "sig_d5e6f7a8b9c0d1e2f3a4"
      }
    ]
  },
  {
    id: "EVID-004",
    name: "phishing_email_header_chase.pdf",
    type: EvidenceType.PDF,
    size: "245 KB",
    sha256: "1c2d3e4f5a6b7c8d9e10a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3",
    uploadTime: "2026-07-05T14:30:22-07:00",
    integrityVerified: true,
    storageStatus: "Cold Storage",
    verificationStatus: "Verified",
    metadata: {
      deviceModel: "Desktop Chrome OS",
      ownerName: "Vikram Sen (Victim)",
      gpsCoordinates: "22.5726° N, 88.3639° E (Kolkata)",
      exifDate: "2026-07-05T13:45:00-07:00",
      fileExtension: ".pdf",
      suspiciousIndicators: ["Mismatched SPF/DKIM records", "Sender server IP routed via proxy", "Spoofed domain bank-update-auth-care.com"]
    },
    chainOfCustody: [
      {
        timestamp: "2026-07-05T14:30:22-07:00",
        action: "Citizen Submission via Portal",
        actorName: "Vikram Sen",
        actorDesignation: "Citizen Reporter",
        signatureHash: "sig_1c2d3e4f5a6b7c8d9e10"
      },
      {
        timestamp: "2026-07-05T14:30:30-07:00",
        action: "Automated Evidence Validation & Integrity Hash Locked",
        actorName: "Platform Secure Node",
        actorDesignation: "System Kernel",
        signatureHash: "sig_2f3a4b5c6d7e8f9a0b1c"
      }
    ]
  },
  {
    id: "EVID-005",
    name: "call_recording_scam_support.mp3",
    type: EvidenceType.AUDIO,
    size: "3.4 MB",
    sha256: "5a6b7c8d9e10a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7",
    uploadTime: "2026-07-05T11:05:00-07:00",
    integrityVerified: true,
    storageStatus: "Hot Tier",
    verificationStatus: "Verified",
    metadata: {
      deviceModel: "Redmi Note 12",
      ownerName: "Manpreet Singh (Victim)",
      gpsCoordinates: "30.7333° N, 76.7794° E (Chandigarh)",
      exifDate: "2026-07-05T10:48:32-07:00",
      fileExtension: ".mp3",
      suspiciousIndicators: ["OTP requesting voice pattern", "Aggressive social engineering tactics", "Impersonation of HDFC Bank Manager"]
    },
    chainOfCustody: [
      {
        timestamp: "2026-07-05T11:05:00-07:00",
        action: "Citizen Submission via Portal",
        actorName: "Manpreet Singh",
        actorDesignation: "Citizen Reporter",
        signatureHash: "sig_5a6b7c8d9e10a2b3c4d5"
      },
      {
        timestamp: "2026-07-05T11:05:12-07:00",
        action: "Automated Audio Extraction & Hash Security",
        actorName: "Platform Secure Node",
        actorDesignation: "System Kernel",
        signatureHash: "sig_e2f3a4b5c6d7e8f9a0b1"
      }
    ]
  },
  {
    id: "EVID-006",
    name: "fraudulent_website_apk.bin",
    type: EvidenceType.VIDEO, // Used as placeholder
    size: "18.2 MB",
    sha256: "e10a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e10a2",
    uploadTime: "2026-07-04T16:45:00-07:00",
    integrityVerified: true,
    storageStatus: "Enclave",
    verificationStatus: "Verified",
    metadata: {
      deviceModel: "Kali Linux Forensic VM",
      ownerName: "Inspector Rajesh Kumar",
      gpsCoordinates: "28.6139° N, 77.2090° E (New Delhi Lab)",
      exifDate: "2026-07-04T16:30:11-07:00",
      fileExtension: ".apk",
      suspiciousIndicators: ["Stealth SMS interception modules", "Unsigned SDK wrapper", "Exfiltrates contacts list to Russian server"]
    },
    chainOfCustody: [
      {
        timestamp: "2026-07-04T16:45:00-07:00",
        action: "Malware Isolation & Safe Preservation",
        actorName: "Inspector Rajesh Kumar",
        actorDesignation: "Senior Cyber Investigator",
        signatureHash: "sig_f7a8b9c0d1e2f3a4b5c6"
      },
      {
        timestamp: "2026-07-04T16:45:08-07:00",
        action: "Sandbox Hash Lock",
        actorName: "Platform Malware Vault",
        actorDesignation: "Security Module",
        signatureHash: "sig_0d1e2f3a4b5c6d7e8f9a"
      }
    ]
  }
];

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: "COMP-2026-1049",
    citizenName: "Aarav Mehta",
    citizenPhone: "+91 98765 43210",
    citizenEmail: "aarav.mehta@gmail.com",
    citizenIdType: "Aadhaar Card",
    citizenIdNumber: "XXXX-XXXX-8904",
    fraudType: FraudType.PHISHING,
    bankName: "ICICI Bank",
    amount: 145000,
    incidentDate: "2026-07-06",
    location: "Mumbai, Maharashtra",
    description: "Received a fake SMS claiming my ICICI Credit Card reward points worth ₹12,500 were expiring. Clicked a link that looked like ICICI reward redemption. I entered my login credentials and OTP, and immediately ₹1.45 Lakhs was debited and transferred via IMPS.",
    riskScore: 82,
    riskLevel: RiskLevel.HIGH,
    status: "Case Created",
    timestamp: "2026-07-06T08:15:00-07:00",
    evidenceCount: 1,
    attachedEvidenceIds: ["EVID-001"]
  },
  {
    id: "COMP-2026-1048",
    citizenName: "Pooja Hegde",
    citizenPhone: "+91 91234 56789",
    citizenEmail: "pooja.h@yahoo.com",
    citizenIdType: "PAN Card",
    citizenIdNumber: "APXPHXXXXK",
    fraudType: FraudType.FINANCIAL_FRAUD,
    bankName: "State Bank of India",
    amount: 320000,
    incidentDate: "2026-07-05",
    location: "Bengaluru, Karnataka",
    description: "A buyer on Olx sent me a QR code to receive a payment of ₹32,000 for my used sofa. He instructed me to scan the QR and enter my UPI PIN to 'receive the funds'. The moment I scanned and entered my PIN, ₹3,20,000 was debited in 4 successive transactions of ₹80,000.",
    riskScore: 94,
    riskLevel: RiskLevel.CRITICAL,
    status: "Case Created",
    timestamp: "2026-07-06T07:22:10-07:00",
    evidenceCount: 1,
    attachedEvidenceIds: ["EVID-002"]
  },
  {
    id: "COMP-2026-1047",
    citizenName: "Manpreet Singh",
    citizenPhone: "+91 99887 76655",
    citizenEmail: "manpreet_chd@gmail.com",
    citizenIdType: "Voter ID",
    citizenIdNumber: "EPIC987654",
    fraudType: FraudType.ONLINE_SCAM,
    bankName: "HDFC Bank",
    amount: 85000,
    incidentDate: "2026-07-05",
    location: "Chandigarh",
    description: "Got a call from +91 76543 21098 pretending to be HDFC Credit Card Verification team. They told me there was a suspicious charge on my card, and I must verify my Identity by reading out the verification number sent to my phone. I gave them the OTP and ₹85,000 was debited.",
    riskScore: 68,
    riskLevel: RiskLevel.MEDIUM,
    status: "Case Created",
    timestamp: "2026-07-05T11:05:00-07:00",
    evidenceCount: 1,
    attachedEvidenceIds: ["EVID-005"]
  },
  {
    id: "COMP-2026-1046",
    citizenName: "Vikram Sen",
    citizenPhone: "+91 94330 11223",
    citizenEmail: "vsen_kolkata@rediffmail.com",
    citizenIdType: "Aadhaar Card",
    citizenIdNumber: "XXXX-XXXX-1122",
    fraudType: FraudType.BUSINESS_EMAIL_COMPROMISE,
    bankName: "Axis Bank",
    amount: 1250000,
    incidentDate: "2026-07-04",
    location: "Kolkata, West Bengal",
    description: "Our corporate accountant received an email from what appeared to be our Managing Director's exact email address instructing an immediate vendor payment of ₹12.5 Lakhs to a new bank account. The payment was cleared. Upon manual follow up, we discovered the MD's email was spoofed from a lookalike domain.",
    riskScore: 98,
    riskLevel: RiskLevel.CRITICAL,
    status: "Case Created",
    timestamp: "2026-07-05T14:30:22-07:00",
    evidenceCount: 1,
    attachedEvidenceIds: ["EVID-004"]
  },
  {
    id: "COMP-2026-1045",
    citizenName: "Sanjay Mishra",
    citizenPhone: "+91 88776 65544",
    citizenEmail: "sanjay_m@gmail.com",
    citizenIdType: "Aadhaar Card",
    citizenIdNumber: "XXXX-XXXX-5544",
    fraudType: FraudType.INVESTMENT_SCAM,
    bankName: "State Bank of India",
    amount: 500000,
    incidentDate: "2026-07-03",
    location: "Jaipur, Rajasthan",
    description: "Added to a WhatsApp group named 'A-6 High-Return Stocks Advisory'. Advised by a self-proclaimed foreign fund manager 'Dr. Ryan' to download an app and invest in pre-IPO stocks. I invested ₹5,00,000 in SBI account provided. The app showed my balance reached ₹18,00,000, but they now demand a ₹2,00,000 withdrawal tax.",
    riskScore: 91,
    riskLevel: RiskLevel.CRITICAL,
    status: "Pending",
    timestamp: "2026-07-04T10:15:00-07:00",
    evidenceCount: 0,
    attachedEvidenceIds: []
  }
];

export const INITIAL_CASES: Case[] = [
  {
    id: "CASE-2026-501",
    complaintId: "COMP-2026-1049",
    citizenName: "Aarav Mehta",
    fraudAmount: 145000,
    riskLevel: RiskLevel.HIGH,
    assignedOfficer: "Sub-Inspector Amit Sharma",
    assignedOfficerId: "OFF-203",
    status: CaseStatus.ASSIGNED,
    evidenceCount: 1,
    priority: "High",
    createdAt: "2026-07-06T08:20:00-07:00",
    lastActivityAt: "2026-07-06T08:35:00-07:00",
    timeline: [
      {
        timestamp: "2026-07-06T08:15:00-07:00",
        title: "Complaint Registered",
        description: "Complaint COMP-2026-1049 submitted online by Aarav Mehta.",
        actor: "Citizen Portal",
        type: "system"
      },
      {
        timestamp: "2026-07-06T08:16:12-07:00",
        title: "AI Analysis Complete",
        description: "AI classified fraud category as Phishing with Risk Score 82. Identified threat keyword: 'reward redemption'. Attached WhatsApp chat log.",
        actor: "Intelligent Investigation Engine",
        type: "ai"
      },
      {
        timestamp: "2026-07-06T08:20:00-07:00",
        title: "Case Created & Assigned",
        description: "Case automatically provisioned and routed to SI Amit Sharma based on workload and expertise in phishing vectors.",
        actor: "System Kernel Router",
        type: "system"
      }
    ],
    notes: [
      {
        id: "note-1",
        author: "Sub-Inspector Amit Sharma",
        timestamp: "2026-07-06T08:35:00-07:00",
        content: "Initiating immediate response. Contacted ICICI Bank Nodal Officer to request a trace-and-freeze on the beneficiary account ending in 4920."
      }
    ],
    digitalSignatures: [
      {
        actor: "Sub-Inspector Amit Sharma",
        timestamp: "2026-07-06T08:21:00-07:00",
        action: "Officer Assignment Acceptance",
        hash: "dsig_501_amit_98ef1"
      }
    ]
  },
  {
    id: "CASE-2026-502",
    complaintId: "COMP-2026-1048",
    citizenName: "Pooja Hegde",
    fraudAmount: 320000,
    riskLevel: RiskLevel.CRITICAL,
    assignedOfficer: "Inspector Rajesh Kumar",
    assignedOfficerId: "OFF-201",
    status: CaseStatus.EVIDENCE_REVIEW,
    evidenceCount: 1,
    priority: "Immediate",
    createdAt: "2026-07-06T07:25:00-07:00",
    lastActivityAt: "2026-07-06T08:50:00-07:00",
    timeline: [
      {
        timestamp: "2026-07-06T07:22:10-07:00",
        title: "Complaint Registered",
        description: "Complaint COMP-2026-1048 submitted online by Pooja Hegde.",
        actor: "Citizen Portal",
        type: "system"
      },
      {
        timestamp: "2026-07-06T07:24:00-07:00",
        title: "AI Analysis Complete",
        description: "AI classified fraud category as UPI QR Fraud with Risk Score 94. Extracted recipient address: 'paytm-scammer@paytm'. Marked as high recidivism threat.",
        actor: "Intelligent Investigation Engine",
        type: "ai"
      },
      {
        timestamp: "2026-07-06T07:25:00-07:00",
        title: "Case Created & Assigned",
        description: "Case assigned to Inspector Rajesh Kumar.",
        actor: "System Kernel Router",
        type: "system"
      },
      {
        timestamp: "2026-07-06T08:12:00-07:00",
        title: "Forensic Extraction Initiated",
        description: "EXIF metadata extracted from fake bank receipt screenshot. Discovered discrepancy in PNG rendering parameters.",
        actor: "Inspector Rajesh Kumar",
        type: "officer"
      }
    ],
    notes: [
      {
        id: "note-2",
        author: "Inspector Rajesh Kumar",
        timestamp: "2026-07-06T08:45:00-07:00",
        content: "The receipt uploaded shows clear signs of digital manipulation (modified transaction amount fonts). The recipient UPI ID is registered to an entity in Jamtara, Jharkhand. Raising cross-jurisdiction notice."
      }
    ],
    digitalSignatures: [
      {
        actor: "Inspector Rajesh Kumar",
        timestamp: "2026-07-06T07:26:00-07:00",
        action: "Officer Assignment Acceptance",
        hash: "dsig_502_rajesh_ab221"
      },
      {
        actor: "Inspector Rajesh Kumar",
        timestamp: "2026-07-06T08:12:30-07:00",
        action: "Metadata Forensic Capture Authorization",
        hash: "dsig_502_forensics_891e"
      }
    ]
  },
  {
    id: "CASE-2026-503",
    complaintId: "COMP-2026-1047",
    citizenName: "Manpreet Singh",
    fraudAmount: 85000,
    riskLevel: RiskLevel.MEDIUM,
    assignedOfficer: "Sub-Inspector Amit Sharma",
    assignedOfficerId: "OFF-203",
    status: CaseStatus.INVESTIGATION,
    evidenceCount: 1,
    priority: "Medium",
    createdAt: "2026-07-05T11:15:00-07:00",
    lastActivityAt: "2026-07-05T17:30:00-07:00",
    timeline: [
      {
        timestamp: "2026-07-05T11:05:00-07:00",
        title: "Complaint Registered",
        description: "Complaint COMP-2026-1047 submitted by Manpreet Singh.",
        actor: "Citizen Portal",
        type: "system"
      },
      {
        timestamp: "2026-07-05T11:15:00-07:00",
        title: "Case Assigned",
        description: "Case routed to SI Amit Sharma.",
        actor: "System Kernel Router",
        type: "system"
      },
      {
        timestamp: "2026-07-05T14:30:00-07:00",
        title: "Audio Transcript Analysis",
        description: "Audio call recording analysis completed. Identified call origin from Mewat, Haryana cellular tower ID 4920A.",
        actor: "Intelligent Investigation Engine",
        type: "ai"
      }
    ],
    notes: [
      {
        id: "note-3",
        author: "Sub-Inspector Amit Sharma",
        timestamp: "2026-07-05T16:20:00-07:00",
        content: "Caller IMEI has been blacklisted on the CEIR portal. Tracing of the target bank account shows that funds were immediately routed to 3 secondary mule accounts. Issuing debit-freeze orders."
      }
    ],
    digitalSignatures: [
      {
        actor: "Sub-Inspector Amit Sharma",
        timestamp: "2026-07-05T11:16:00-07:00",
        action: "Officer Assignment Acceptance",
        hash: "dsig_503_amit_771f8"
      }
    ]
  },
  {
    id: "CASE-2026-504",
    complaintId: "COMP-2026-1046",
    citizenName: "Vikram Sen",
    fraudAmount: 1250000,
    riskLevel: RiskLevel.CRITICAL,
    assignedOfficer: "Shaik Abdul Muneer",
    assignedOfficerId: "OFF-202",
    status: CaseStatus.REPORT_GENERATION,
    evidenceCount: 1,
    priority: "Immediate",
    createdAt: "2026-07-05T14:40:00-07:00",
    lastActivityAt: "2026-07-06T09:10:00-07:00",
    timeline: [
      {
        timestamp: "2026-07-05T14:30:22-07:00",
        title: "Complaint Registered",
        description: "Complaint COMP-2026-1046 submitted by Vikram Sen.",
        actor: "Citizen Portal",
        type: "system"
      },
      {
        timestamp: "2026-07-05T14:40:00-07:00",
        title: "Case Assigned to Shaik Abdul Muneer",
        description: "High value corporate scam assigned to Shaik Abdul Muneer, Digital Forensic Analyst, Assistant Professor, Aditya University.",
        actor: "System Kernel Router",
        type: "system"
      },
      {
        timestamp: "2026-07-05T16:00:00-07:00",
        title: "Domain Analysis Completed",
        description: "Email header SPF/DKIM validation failed. Target domain resolved to a foreign server hosting known phishing proxies.",
        actor: "Digital Forensics Division Lab",
        type: "officer"
      },
      {
        timestamp: "2026-07-06T09:00:00-07:00",
        title: "Mule Bank Accounts Frozen",
        description: "Axis Bank nodal officer confirmed freezing of ₹8.4 Lakhs in the recipient account. Remainder was withdrawn from an ATM in Haryana.",
        actor: "Shaik Abdul Muneer",
        type: "officer"
      }
    ],
    notes: [
      {
        id: "note-4",
        author: "Shaik Abdul Muneer",
        timestamp: "2026-07-06T09:10:00-07:00",
        content: "Drafting formal Court Charge Sheet and evidence preservation report. The SHA-256 hash has been anchored onto our state evidence register. Ready for judicial lock."
      }
    ],
    digitalSignatures: [
      {
        actor: "Shaik Abdul Muneer",
        timestamp: "2026-07-05T14:45:00-07:00",
        action: "Officer Assignment Acceptance",
        hash: "dsig_504_muneer_001fe"
      },
      {
        actor: "Shaik Abdul Muneer",
        timestamp: "2026-07-06T09:05:00-07:00",
        action: "Digital Ledger Freeze Authorization",
        hash: "dsig_504_ledger_992ea"
      }
    ]
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: "LOG-92801",
    timestamp: "2026-07-06T09:15:22-07:00",
    actor: "Inspector Rajesh Kumar (OFF-201)",
    action: "Evidence Lock SHA-256 Verified",
    module: "Evidence Repository",
    ipAddress: "10.128.4.15",
    hash: "al_883fe92e1bbda20eef92318cf"
  },
  {
    id: "LOG-92800",
    timestamp: "2026-07-06T09:05:11-07:00",
    actor: "Shaik Abdul Muneer (OFF-202)",
    action: "Case File status updated: REPORT_GENERATION",
    module: "Investigator Workspace",
    ipAddress: "10.128.4.22",
    hash: "al_11a88ebcdde778eaef991eef3"
  },
  {
    id: "LOG-92799",
    timestamp: "2026-07-06T08:35:00-07:00",
    actor: "Sub-Inspector Amit Sharma (OFF-203)",
    action: "Forensic Case Note added to CASE-2026-501",
    module: "Investigator Workspace",
    ipAddress: "10.128.4.45",
    hash: "al_4920ffeedd3345ea981bf00ef"
  },
  {
    id: "LOG-92798",
    timestamp: "2026-07-06T08:16:12-07:00",
    actor: "AI Agent Service",
    action: "Intelligent NLP & OCR Complete: COMP-2026-1049",
    module: "AI Investigation Engine",
    ipAddress: "127.0.0.1",
    hash: "al_77ea9c81124efbdaee88bcde1"
  }
];

export const INDIA_HOTSPOTS = [
  { name: "Jamtara, Jharkhand", lat: 24.12, lng: 86.80, count: 48, intensity: "CRITICAL", scam: "UPI QR & Phishing Hub" },
  { name: "Mewat, Haryana", lat: 28.02, lng: 77.01, count: 42, intensity: "CRITICAL", scam: "OTP Bypass & Fake Support" },
  { name: "Delhi NCR", lat: 28.61, lng: 77.20, count: 35, intensity: "HIGH", scam: "Credit Card Reward Scams" },
  { name: "Mumbai, Maharashtra", lat: 19.07, lng: 72.87, count: 29, intensity: "HIGH", scam: "Corporate Business Email Spoofing" },
  { name: "Bengaluru, Karnataka", lat: 12.97, lng: 77.59, count: 26, intensity: "MEDIUM", scam: "OLX Scanner & Tech Job Scams" },
  { name: "Hyderabad, Telangana", lat: 17.38, lng: 78.48, count: 18, intensity: "MEDIUM", scam: "Crypto advisory/Investment Scams" },
  { name: "Ahmedabad, Gujarat", lat: 23.02, lng: 72.57, count: 12, intensity: "LOW", scam: "Loan App Extortions" }
];

export const BANK_WISE_DATA = [
  { name: "State Bank of India", count: 142, loss: "₹4.2 Cr" },
  { name: "HDFC Bank", count: 98, loss: "₹3.1 Cr" },
  { name: "ICICI Bank", count: 87, loss: "₹2.8 Cr" },
  { name: "Axis Bank", count: 64, loss: "₹2.1 Cr" },
  { name: "Punjab National Bank", count: 45, loss: "₹1.2 Cr" }
];

export const FRAUD_TYPES_DIST = [
  { name: "Phishing / Reward", value: 38 },
  { name: "UPI QR / Olx", value: 25 },
  { name: "Crypto Advisory", value: 15 },
  { name: "OTP Fraud", value: 12 },
  { name: "Email Spoofing", value: 10 }
];

export const STATE_WISE_DATA = [
  { state: "Maharashtra", complaints: 240, active: 45 },
  { state: "Karnataka", complaints: 185, active: 32 },
  { state: "Delhi NCR", complaints: 160, active: 28 },
  { state: "Haryana", complaints: 142, active: 42 },
  { state: "Jharkhand", complaints: 124, active: 38 },
  { state: "Gujarat", complaints: 94, active: 15 }
];

export const ANALYTICS_TRENDS = [
  { month: "Jan", complaints: 110, recoveryRate: 35, totalLoss: 1.8 },
  { month: "Feb", complaints: 145, recoveryRate: 38, totalLoss: 2.2 },
  { month: "Mar", complaints: 190, recoveryRate: 42, totalLoss: 3.1 },
  { month: "Apr", complaints: 220, recoveryRate: 45, totalLoss: 3.5 },
  { month: "May", complaints: 280, recoveryRate: 51, totalLoss: 4.6 },
  { month: "Jun", complaints: 340, recoveryRate: 58, totalLoss: 5.2 }
];

const CITIZEN_NAMES_POOL = [
  "Rohan Deshmukh", "Nikhil Verma", "Ananya Sen", "Preeti Nair", "Karan Johar", 
  "Suresh Raina", "Gaurav Kapoor", "Ishita Dutta", "Deepak Chawla", "Meera Nair",
  "Sneha Reddy", "Abhishek Das", "Tarun Gill", "Divya Teja", "Yash Singhal"
];

const BANKS_POOL = ["State Bank of India", "ICICI Bank", "HDFC Bank", "Axis Bank", "Punjab National Bank", "Canara Bank"];
const LOCATIONS_POOL = ["Mumbai, Maharashtra", "Bengaluru, Karnataka", "New Delhi", "Jamtara, Jharkhand", "Mewat, Haryana", "Hyderabad, Telangana", "Kolkata, West Bengal", "Pune, Maharashtra", "Gurugram, Haryana"];

export function generateMockComplaint(idIndex: number): Complaint {
  const name = CITIZEN_NAMES_POOL[Math.floor(Math.random() * CITIZEN_NAMES_POOL.length)];
  const bank = BANKS_POOL[Math.floor(Math.random() * BANKS_POOL.length)];
  const location = LOCATIONS_POOL[Math.floor(Math.random() * LOCATIONS_POOL.length)];
  const amount = Math.floor(Math.random() * 8) * 50000 + 15000;
  
  const fraudTypeKeys = Object.values(FraudType);
  const fraudType = fraudTypeKeys[Math.floor(Math.random() * fraudTypeKeys.length)];
  
  const riskScore = Math.floor(Math.random() * 41) + 55; // 55 to 95
  let riskLevel = RiskLevel.MEDIUM;
  if (riskScore > 85) riskLevel = RiskLevel.CRITICAL;
  else if (riskScore > 75) riskLevel = RiskLevel.HIGH;

  const id = `COMP-2026-${1050 + idIndex}`;
  const now = new Date();
  
  return {
    id,
    citizenName: name,
    citizenPhone: `+91 ${Math.floor(10000 + Math.random() * 90000)} ${Math.floor(10000 + Math.random() * 90000)}`,
    citizenEmail: `${name.toLowerCase().replace(" ", ".")}@example.com`,
    citizenIdType: "Aadhaar Card",
    citizenIdNumber: `XXXX-XXXX-${Math.floor(1000 + Math.random() * 9000)}`,
    fraudType,
    bankName: bank,
    amount,
    incidentDate: now.toISOString().split("T")[0],
    location,
    description: `Automated feed notification alert: Digital forensics monitor flagged a suspicious transaction of ₹${amount.toLocaleString()} originating from ${location} linked to ${bank}. Transaction ID: IMPS-${Math.floor(100000 + Math.random() * 900000)}. AI is scanning metadata files...`,
    riskScore,
    riskLevel,
    status: "Pending",
    timestamp: now.toISOString(),
    evidenceCount: 1,
    attachedEvidenceIds: [`EVID-${200 + idIndex}`]
  };
}

export function generateMockEvidence(complaintId: string, citizenName: string, idIndex: number): Evidence {
  const hashChars = "0123456789abcdef";
  let hash = "";
  for (let i = 0; i < 64; i++) {
    hash += hashChars[Math.floor(Math.random() * 16)];
  }
  
  const now = new Date().toISOString();
  const fileNames = ["chat_screenshot.jpg", "bank_payment_receipt.pdf", "sms_header_log.txt", "unauthorized_apk.bin", "phishing_redirect_qr.png"];
  const fileName = fileNames[Math.floor(Math.random() * fileNames.length)];
  
  const evTypes = [EvidenceType.IMAGE, EvidenceType.PDF, EvidenceType.CHAT_EXPORT, EvidenceType.QR_CODE];
  const evType = evTypes[Math.floor(Math.random() * evTypes.length)];

  return {
    id: `EVID-${100 + idIndex}`,
    name: `${complaintId.toLowerCase()}_${fileName}`,
    type: evType,
    size: `${(Math.random() * 3 + 0.1).toFixed(1)} MB`,
    sha256: hash,
    uploadTime: now,
    integrityVerified: true,
    storageStatus: "Enclave",
    verificationStatus: "Verified",
    metadata: {
      deviceModel: "Android Secure Sandbox",
      ownerName: `${citizenName} (Submitted)`,
      gpsCoordinates: "20.5937° N, 78.9629° E (India Network Hub)",
      exifDate: now,
      fileExtension: fileName.substring(fileName.lastIndexOf(".")),
      suspiciousIndicators: ["Automated system checks passed", "Payload signature verified", "Secure timestamp lock complete"]
    },
    chainOfCustody: [
      {
        timestamp: now,
        action: "Citizen Portal Submission Entry",
        actorName: citizenName,
        actorDesignation: "Citizen Reporter",
        signatureHash: `sig_c_${hash.substring(0, 10)}`
      },
      {
        timestamp: now,
        action: "Automated Evidence Validation & Integrity Hash Locked",
        actorName: "Platform Secure Node",
        actorDesignation: "System Kernel",
        signatureHash: `sig_s_${hash.substring(10, 20)}`
      }
    ]
  };
}
