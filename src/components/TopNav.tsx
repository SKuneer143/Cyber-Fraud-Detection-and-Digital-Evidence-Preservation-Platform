import React, { useState, useEffect } from "react";
import { usePlatform } from "../context/PlatformContext";
import { 
  Bell, 
  Search, 
  Moon, 
  Sun, 
  User, 
  ChevronDown, 
  ShieldCheck, 
  MapPin, 
  Clock, 
  Trash2,
  Calendar
} from "lucide-react";

export const TopNav: React.FC = () => {
  const { 
    isDarkMode, 
    setIsDarkMode, 
    notifications, 
    clearNotifications, 
    markNotificationRead 
  } = usePlatform();

  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className={`h-16 border-b px-6 flex items-center justify-between shrink-0 z-40 relative ${
      isDarkMode 
        ? "bg-slate-950/80 backdrop-blur-md border-slate-800 text-slate-100" 
        : "bg-white border-slate-200 text-slate-800"
    }`}>
      {/* Platform Banner */}
      <div className="flex items-center gap-3">
        {/* Government Emblem Symbolism */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-[10px] text-amber-500 shrink-0">
            🇮🇳
          </div>
          <div>
            <h1 className="text-xs sm:text-sm font-extrabold tracking-tight text-blue-500 dark:text-blue-400">
              CYBER FRAUD DETECTION & DIGITAL EVIDENCE PRESERVATION PLATFORM
            </h1>
            <p className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 font-semibold tracking-wide uppercase flex items-center gap-1">
              <span>National Forensic Cell</span>
              <span className="opacity-40">•</span>
              <span className="text-slate-600 dark:text-slate-300">Directed by Shaik Abdul Muneer, Assistant Professor</span>
            </p>
          </div>
        </div>
      </div>

      {/* Global Search and Ticking Clock */}
      <div className="hidden md:flex items-center gap-6">
        <div className="relative w-64">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <Search className="w-3.5 h-3.5" />
          </span>
          <input
            type="text"
            placeholder="Search Complaint ID, Case, Hash..."
            className={`w-full pl-9 pr-4 py-1.5 rounded-lg text-xs outline-none transition-all border ${
              isDarkMode 
                ? "bg-slate-950 border-slate-800 focus:border-blue-500 text-slate-100" 
                : "bg-slate-100 border-slate-200 focus:border-blue-600 focus:bg-white text-slate-800"
            }`}
          />
        </div>

        {/* Precise Government Clock */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[11px] font-mono ${
          isDarkMode ? "bg-slate-950 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-600"
        }`}>
          <Clock className="w-3.5 h-3.5 text-blue-500" />
          <span>{currentTime.toLocaleDateString()}</span>
          <span className="opacity-40">|</span>
          <span className="text-slate-200 dark:text-blue-400 font-bold">
            {currentTime.toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Profile, Theme, and Interactive Notifications */}
      <div className="flex items-center gap-4">
        {/* Theme Switcher */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          title="Toggle Theme"
          className={`p-2 rounded-lg border transition-colors ${
            isDarkMode 
              ? "bg-slate-800 border-slate-700 hover:bg-slate-700 text-amber-400" 
              : "bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600"
          }`}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2 rounded-lg border transition-colors relative ${
              isDarkMode 
                ? "bg-slate-800 border-slate-700 hover:bg-slate-700" 
                : "bg-slate-100 border-slate-200 hover:bg-slate-200"
            }`}
          >
            <Bell className="w-4 h-4 text-slate-400 hover:text-slate-100" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[9px] font-bold text-white items-center justify-center">
                  {unreadCount}
                </span>
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className={`absolute right-0 mt-2 w-80 rounded-xl shadow-2xl border overflow-hidden z-50 ${
              isDarkMode 
                ? "bg-slate-900 border-slate-800 text-slate-200 shadow-slate-950/80" 
                : "bg-white border-slate-200 text-slate-800 shadow-slate-300/40"
            }`}>
              <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-xs tracking-wider uppercase text-slate-400">System Logs & Alerts</span>
                {notifications.length > 0 && (
                  <button 
                    onClick={clearNotifications}
                    className="text-[10px] text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
                  >
                    <Trash2 className="w-3 h-3" /> Clear All
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-slate-800">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-500 font-mono">
                    No active telemetry updates.
                  </div>
                ) : (
                  notifications.map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => markNotificationRead(item.id)}
                      className={`p-3.5 text-xs transition-colors cursor-pointer hover:bg-slate-800/40 flex flex-col gap-1 ${
                        !item.read ? "bg-blue-900/10 border-l-2 border-blue-500" : ""
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-semibold text-blue-400 text-[11px] truncate pr-2">{item.title}</span>
                        <span className="text-[9px] text-slate-500 font-mono">{item.time}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{item.message}</p>
                    </div>
                  ))
                )}
              </div>
              <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/40 text-center text-[10px] text-slate-500 font-mono">
                Security clearance level: L3-ADMIN
              </div>
            </div>
          )}
        </div>

        {/* User Badge */}
        <div className={`flex items-center gap-2 pl-3 border-l ${isDarkMode ? "border-slate-800" : "border-slate-200"}`}>
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white shadow shadow-blue-500/20 shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold leading-none flex items-center gap-1">
              <span>Shaik Abdul Muneer</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <span className="text-[9px] text-slate-500 font-medium">Digital Forensic Analyst & Asst. Professor</span>
          </div>
        </div>
      </div>
    </header>
  );
};
