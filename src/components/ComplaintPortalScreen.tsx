import React, { useState, useRef } from "react";
import { usePlatform } from "../context/PlatformContext";
import { FraudType, RiskLevel, Complaint, EvidenceType, Evidence } from "../types";
import { 
  UploadCloud, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Briefcase, 
  IndianRupee, 
  Building2, 
  FileCheck2, 
  CheckCircle2, 
  FileText, 
  Trash2,
  X,
  Brain
} from "lucide-react";

export const ComplaintPortalScreen: React.FC = () => {
  const { addComplaint, triggerAIInvestigation, setCurrentView, isDarkMode } = usePlatform();

  // Form State
  const [citizenName, setCitizenName] = useState("");
  const [citizenPhone, setCitizenPhone] = useState("");
  const [citizenEmail, setCitizenEmail] = useState("");
  const [citizenIdType, setCitizenIdType] = useState("Aadhaar Card");
  const [citizenIdNumber, setCitizenIdNumber] = useState("");
  
  const [fraudType, setFraudType] = useState<FraudType>(FraudType.PHISHING);
  const [bankName, setBankName] = useState("State Bank of India");
  const [amount, setAmount] = useState("");
  const [incidentDate, setIncidentDate] = useState("");
  const [location, setLocation] = useState("Mumbai, Maharashtra");
  const [description, setDescription] = useState("");

  // Upload state
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string; progress: number; type: EvidenceType; completed: boolean }[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState("");

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFiles = (files: FileList) => {
    const newFiles = Array.from(files).map((f) => {
      // Determine simulated evidence type
      let evType = EvidenceType.IMAGE;
      if (f.name.endsWith(".pdf")) evType = EvidenceType.PDF;
      else if (f.name.endsWith(".mp3") || f.name.endsWith(".wav")) evType = EvidenceType.AUDIO;
      else if (f.name.endsWith(".txt") || f.name.endsWith(".csv")) evType = EvidenceType.CHAT_EXPORT;
      
      return {
        name: f.name,
        size: `${(f.size / (1024 * 1024)).toFixed(2)} MB`,
        progress: 0,
        type: evType,
        completed: false
      };
    });

    setUploadedFiles((prev) => [...prev, ...newFiles]);

    // Simulate upload progress
    newFiles.forEach((file) => {
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 25) + 15;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(interval);
          setUploadedFiles((prev) => 
            prev.map((f) => f.name === file.name ? { ...f, progress: 100, completed: true } : f)
          );
        } else {
          setUploadedFiles((prev) => 
            prev.map((f) => f.name === file.name ? { ...f, progress: currentProgress } : f)
          );
        }
      }, 300);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!citizenName || !citizenPhone || !amount) {
      alert("Please fill in required fields (Name, Phone, Fraud Amount).");
      return;
    }

    setIsSubmitting(true);

    // Simulate formal evidence envelope and metadata generation
    setTimeout(() => {
      const complaintId = `COMP-2026-${1000 + Math.floor(Math.random() * 9000)}`;
      const riskScore = Math.floor(Math.random() * 31) + 65; // 65 - 95
      let riskLevel = RiskLevel.MEDIUM;
      if (riskScore > 85) riskLevel = RiskLevel.CRITICAL;
      else if (riskScore > 75) riskLevel = RiskLevel.HIGH;

      const newComplaint: Complaint = {
        id: complaintId,
        citizenName,
        citizenPhone,
        citizenEmail,
        citizenIdType,
        citizenIdNumber,
        fraudType,
        bankName,
        amount: parseFloat(amount) || 0,
        incidentDate: incidentDate || new Date().toISOString().split("T")[0],
        location,
        description: description || "Citizen submitted direct complaint record. No additional description provided.",
        riskScore,
        riskLevel,
        status: "Pending",
        timestamp: new Date().toISOString(),
        evidenceCount: uploadedFiles.length,
        attachedEvidenceIds: []
      };

      addComplaint(newComplaint);
      setSubmittedId(complaintId);
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Connected Workflow: Trigger the AI Investigation Engine on this specific case!
      triggerAIInvestigation(complaintId);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold tracking-tight">Citizen Cyber Fraud Reporting Intake</h2>
        <p className="text-xs text-slate-400 font-medium">
          Official grievance submission interface. Information is encrypted and routed directly to the Central Cyber Cell.
        </p>
      </div>

      {isSubmitted ? (
        <div className={`p-8 rounded-xl border text-center space-y-6 ${
          isDarkMode ? "bg-slate-900/40 border-emerald-500/20" : "bg-white border-emerald-200"
        }`}>
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-emerald-400">Complaint Registered Successfully</h3>
            <p className="text-xs font-mono">Grievance ID: <span className="font-extrabold text-blue-400">{submittedId}</span></p>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              Your report and associated evidence files have been securely hashed (SHA-256) and anchored in our preservation enclave.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                // Reset form state
                setCitizenName("");
                setCitizenPhone("");
                setCitizenEmail("");
                setCitizenIdNumber("");
                setAmount("");
                setIncidentDate("");
                setDescription("");
                setUploadedFiles([]);
                setIsSubmitted(false);
              }}
              className="px-4 py-2 text-xs font-semibold rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              Submit Another Grievance
            </button>
            <button
              onClick={() => {
                // Switch view to Screen 4 (AI Investigation Engine) to watch it process!
                setCurrentView(4);
              }}
              className="px-4 py-2 text-xs font-semibold rounded bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-1.5"
            >
              <Brain className="w-4 h-4" />
              Monitor AI Forensic Extraction
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left side: Form Details */}
            <div className={`p-5 rounded-xl border space-y-4 ${
              isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
            }`}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-500 flex items-center gap-2">
                <User className="w-4 h-4" /> 1. Complainant Personal Details
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name *</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><User className="w-3.5 h-3.5" /></span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aarav Sharma"
                      value={citizenName}
                      onChange={(e) => setCitizenName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded border bg-slate-950/40 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Phone Number *</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><Phone className="w-3.5 h-3.5" /></span>
                      <input
                        type="tel"
                        required
                        placeholder="+91 99..."
                        value={citizenPhone}
                        onChange={(e) => setCitizenPhone(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded border bg-slate-950/40 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><Mail className="w-3.5 h-3.5" /></span>
                      <input
                        type="email"
                        placeholder="name@email.com"
                        value={citizenEmail}
                        onChange={(e) => setCitizenEmail(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded border bg-slate-950/40 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Identity Document Type</label>
                    <select
                      value={citizenIdType}
                      onChange={(e) => setCitizenIdType(e.target.value)}
                      className="w-full px-3 py-2 rounded border bg-slate-950 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                    >
                      <option>Aadhaar Card</option>
                      <option>PAN Card</option>
                      <option>Voter ID</option>
                      <option>Passport</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">ID Number</label>
                    <input
                      type="text"
                      placeholder="e.g. XXXX-XXXX-1234"
                      value={citizenIdNumber}
                      onChange={(e) => setCitizenIdNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded border bg-slate-950/40 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                    />
                  </div>
                </div>
              </div>

              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-500 flex items-center gap-2 pt-2">
                <Briefcase className="w-4 h-4" /> 2. Incident & Fraud Details
              </h3>

              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Fraud Category</label>
                    <select
                      value={fraudType}
                      onChange={(e) => setFraudType(e.target.value as FraudType)}
                      className="w-full px-3 py-2 rounded border bg-slate-950 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                    >
                      {Object.values(FraudType).map((ft) => (
                        <option key={ft} value={ft}>{ft}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Target Institution / Bank</label>
                    <select
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full px-3 py-2 rounded border bg-slate-950 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                    >
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Punjab National Bank</option>
                      <option>Paytm Payments Bank</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Financial Loss Amount *</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><IndianRupee className="w-3.5 h-3.5" /></span>
                      <input
                        type="number"
                        required
                        placeholder="₹ INR"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded border bg-slate-950/40 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Date of Incident</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><Calendar className="w-3.5 h-3.5" /></span>
                      <input
                        type="date"
                        value={incidentDate}
                        onChange={(e) => setIncidentDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded border bg-slate-950/40 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Victim Location</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500"><MapPin className="w-3.5 h-3.5" /></span>
                      <input
                        type="text"
                        placeholder="City, State"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded border bg-slate-950/40 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Incident Narrative Description</label>
                  <textarea
                    rows={3}
                    placeholder="Provide a chronological narrative of the scam. Include links clicked, phone numbers of callers, or any UPI ID handles used..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 rounded border bg-slate-950/40 border-slate-800 focus:border-blue-500 outline-none text-xs text-slate-200 leading-relaxed"
                  />
                </div>
              </div>
            </div>

            {/* Right side: Evidence Dropzone & Progress */}
            <div className={`p-5 rounded-xl border flex flex-col justify-between space-y-4 ${
              isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
            }`}>
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-blue-500 flex items-center gap-2">
                  <UploadCloud className="w-4 h-4" /> 3. Forensic Evidence Preservation
                </h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Upload screenshots, videos, audio call recordings, chat exports (WhatsApp/Telegram), bank statements, or QR code screenshots. Secure SHA-256 blocks will be created instantly.
                </p>

                {/* Dropzone area */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
                    isDragging
                      ? "border-blue-500 bg-blue-500/5"
                      : "border-slate-800 hover:border-slate-700 bg-slate-950/20"
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2 animate-bounce" />
                  <span className="text-xs font-semibold block text-slate-300">Drag & Drop Forensic Artifacts</span>
                  <span className="text-[10px] text-slate-500 block mt-1">or click to browse local files</span>
                </div>

                {/* Uploaded Files Tracker */}
                <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                  {uploadedFiles.map((file, fIdx) => (
                    <div 
                      key={fIdx} 
                      className="p-2.5 rounded bg-slate-950 border border-slate-900 flex items-center justify-between text-xs font-mono"
                    >
                      <div className="flex-1 min-w-0 pr-3">
                        <div className="flex justify-between items-center text-[10px] mb-1">
                          <span className="font-semibold text-slate-300 truncate pr-2 flex items-center gap-1">
                            <FileText className="w-3.5 h-3.5 text-blue-500 shrink-0" /> {file.name}
                          </span>
                          <span className="text-slate-500 shrink-0">{file.size}</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1 rounded overflow-hidden">
                          <div 
                            style={{ width: `${file.progress}%` }}
                            className={`h-full transition-all duration-300 ${
                              file.completed ? "bg-emerald-500" : "bg-blue-500"
                            }`}
                          ></div>
                        </div>
                      </div>
                      <div className="shrink-0 flex items-center gap-1.5 ml-2">
                        {file.completed ? (
                          <span className="text-[9px] font-bold text-emerald-400">HASHED</span>
                        ) : (
                          <span className="text-[9px] font-bold text-slate-500 animate-pulse">{file.progress}%</span>
                        )}
                        <button 
                          type="button" 
                          onClick={() => removeFile(fIdx)} 
                          className="text-slate-500 hover:text-red-400 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-2.5 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
                  isSubmitting
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/10 cursor-pointer"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-slate-500 border-t-transparent rounded-full animate-spin"></span>
                    <span>GENERATING CRYPTOGRAPHIC LEDGER LOCKS...</span>
                  </>
                ) : (
                  <>
                    <FileCheck2 className="w-4 h-4" />
                    <span>AUTHORIZE Grievance Entry & HASH SEAL</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </form>
      )}
    </div>
  );
};
