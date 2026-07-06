import React from "react";
import { usePlatform } from "../context/PlatformContext";
import { 
  LayoutDashboard, 
  UserRound, 
  ShieldAlert, 
  FileLock2, 
  BrainCircuit, 
  BarChart3, 
  Binary, 
  FileSpreadsheet, 
  ServerCrash,
  Play,
  Pause
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const { currentView, setCurrentView, isSimulating, setIsSimulating, isDarkMode } = usePlatform();

  const menuItems = [
    { id: 1, label: "National Dashboard", icon: LayoutDashboard, badge: null },
    { id: 2, label: "Citizen Complaint Portal", icon: UserRound, badge: "Intake" },
    { id: 3, label: "Digital Forensics Viewer", icon: Binary, badge: null },
    { id: 4, label: "AI Investigation Engine", icon: BrainCircuit, badge: "Active" },
    { id: 5, label: "Investigator Workspace", icon: ShieldAlert, badge: "Kanban" },
    { id: 6, label: "Evidence Repository", icon: FileLock2, badge: "Enclave" },
    { id: 7, label: "Court Report Generator", icon: FileSpreadsheet, badge: "PDF" },
    { id: 8, label: "Fraud Analytics", icon: BarChart3, badge: null }
  ];

  return (
    <aside className={`w-64 border-r flex flex-col h-screen shrink-0 ${
      isDarkMode 
        ? "bg-slate-900 border-slate-800 text-slate-100" 
        : "bg-slate-50 border-slate-200 text-slate-800"
    }`}>
      {/* Platform Branding */}
      <div className={`p-4 border-b flex items-center gap-3 ${
        isDarkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-white"
      }`}>
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shrink-0">
          <div className="w-4 h-4 border-2 border-white rotate-45"></div>
        </div>
        <div className="overflow-hidden">
          <h2 className="text-xs font-extrabold tracking-widest text-slate-100 uppercase">NDEP PORTAL</h2>
          <p className="text-[9px] font-bold uppercase opacity-50 text-slate-400 leading-none">National Forensic Cell</p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <span className="px-3 text-[10px] font-bold tracking-wider text-slate-500 uppercase block mb-2">
          Investigation Core
        </span>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-medium transition-all duration-150 relative group border ${
                isActive
                  ? isDarkMode
                    ? "bg-blue-600/10 text-blue-400 font-bold border-blue-500/30"
                    : "bg-blue-50 text-blue-600 font-bold border-blue-200"
                  : isDarkMode
                    ? "text-slate-400 border-transparent hover:bg-slate-900 hover:text-slate-200"
                    : "text-slate-600 border-transparent hover:bg-slate-200/50 hover:text-slate-900"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                isActive ? "text-blue-500" : "text-slate-400 group-hover:text-slate-300"
              }`} />
              <span className="truncate">{item.label}</span>
              {item.badge && (
                <span className={`ml-auto px-1.5 py-0.5 text-[8px] font-bold rounded tracking-wide uppercase shrink-0 ${
                  item.badge === "Active" || item.badge === "Intake"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse"
                    : isDarkMode ? "bg-slate-800 text-slate-400" : "bg-slate-200 text-slate-600"
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Simulator Controls & System Info */}
      <div className={`p-4 border-t text-xs space-y-3 shrink-0 ${
        isDarkMode ? "border-slate-800 bg-slate-950/20" : "border-slate-200 bg-slate-100/40"
      }`}>
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold text-slate-500">Real-Time Simulator</span>
          <span className={`flex h-2 w-2 relative`}>
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
              isSimulating ? "bg-emerald-400" : "bg-amber-400"
            }`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${
              isSimulating ? "bg-emerald-500" : "bg-amber-500"
            }`}></span>
          </span>
        </div>

        <button
          onClick={() => setIsSimulating(!isSimulating)}
          className={`w-full py-1.5 px-3 rounded flex items-center justify-center gap-2 font-semibold transition-colors border ${
            isSimulating
              ? isDarkMode
                ? "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20"
                : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
              : isDarkMode
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
          }`}
        >
          {isSimulating ? (
            <>
              <Pause className="w-3.5 h-3.5" />
              <span>Pause Complaint Feed</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>Resume Live Feed</span>
            </>
          )}
        </button>

        <div className={`p-2.5 rounded border text-[10px] space-y-1.5 font-mono ${
          isDarkMode ? "bg-slate-950 border-slate-850 text-slate-400" : "bg-white border-slate-200 text-slate-500"
        }`}>
          <div className="flex justify-between">
            <span>CORE NODE:</span>
            <span className="text-emerald-500 font-bold">ONLINE</span>
          </div>
          <div className="flex justify-between">
            <span>ENC_SHA256:</span>
            <span className="text-blue-400 font-medium">SHA-256V2</span>
          </div>
          <div className="flex justify-between">
            <span>PROJECT DIR:</span>
            <span className="text-slate-300 dark:text-blue-400 font-bold truncate">S.A. MUNEER</span>
          </div>
          <div className="flex justify-between">
            <span>RANK/ROLE:</span>
            <span className="text-slate-400">ASST PROFESSOR</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
