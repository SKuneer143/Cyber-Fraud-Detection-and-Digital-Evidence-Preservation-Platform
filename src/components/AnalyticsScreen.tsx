import React from "react";
import { usePlatform } from "../context/PlatformContext";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from "recharts";
import { 
  BANK_WISE_DATA, 
  FRAUD_TYPES_DIST, 
  STATE_WISE_DATA, 
  ANALYTICS_TRENDS 
} from "../data";
import { 
  ShieldAlert, 
  TrendingUp, 
  Timer, 
  Cpu, 
  CheckCircle2, 
  Database, 
  TrendingDown, 
  Sparkles 
} from "lucide-react";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export const AnalyticsScreen: React.FC = () => {
  const { isDarkMode } = usePlatform();

  // Highlight metrics
  const performanceKPIs = [
    { label: "AI Prediction Accuracy", value: "96.8%", icon: Cpu, change: "+0.4% this qtr", color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Avg Case Resolve Time", value: "14.8 Hrs", icon: Timer, change: "-2.4h vs last qtr", color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Integrity Verification", value: "100.0%", icon: CheckCircle2, change: "0 failed handoffs", color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "National Recovery Rate", value: "54.2%", icon: TrendingUp, change: "Industry standard: 18%", color: "text-pink-500", bg: "bg-pink-500/10" }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold tracking-tight">National Cyber Fraud Analytics Portal</h2>
        <p className="text-xs text-slate-400 font-medium">
          Comprehensive data tracking, financial recovery rates, target institution vectors, and AI performance metrics.
        </p>
      </div>

      {/* Top operational performance statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceKPIs.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div 
              key={idx}
              className={`p-4 rounded-xl border flex justify-between items-start transition-all duration-200 ${
                isDarkMode 
                  ? "bg-slate-900/60 border-slate-800/80 shadow-slate-950/20" 
                  : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">{kpi.label}</span>
                <p className="text-xl font-mono font-black text-slate-100 dark:text-slate-200 leading-none">{kpi.value}</p>
                <span className="text-[9px] font-semibold text-slate-500 block">{kpi.change}</span>
              </div>
              <div className={`p-2 rounded-lg ${kpi.color} ${kpi.bg}`}>
                <Icon className="w-4 h-4 shrink-0" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Chart 1: Monthly Complaints & Recovery Trends (Area chart) */}
        <div className={`p-5 rounded-xl border flex flex-col h-[320px] ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Monthly Incident & Recovery Scale</h3>
            <span className="text-[10px] font-mono text-slate-500">6-Month Trend</span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_TRENDS}>
                <defs>
                  <linearGradient id="colorComplaints" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRecovery" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <YAxis yAxisId="left" tick={{ fontSize: 9 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? "#0f172a" : "#ffffff", 
                    borderColor: isDarkMode ? "#1e293b" : "#e2e8f0" 
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: "9px" }} />
                <Area yAxisId="left" type="monotone" dataKey="complaints" name="Complaints Filed" stroke="#3b82f6" fillOpacity={1} fill="url(#colorComplaints)" />
                <Area yAxisId="right" type="monotone" dataKey="recoveryRate" name="Recovery Rate %" stroke="#10b981" fillOpacity={1} fill="url(#colorRecovery)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Most Common Scam Types Breakdown (Donut) */}
        <div className={`p-5 rounded-xl border flex flex-col h-[320px] ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Scam Vector Categorization</h3>
            <span className="text-[10px] font-mono text-slate-500">Distribution Scale</span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={FRAUD_TYPES_DIST}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={85}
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
                <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: "9px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Most Targeted Banking Institutions (H-Bar) */}
        <div className={`p-5 rounded-xl border flex flex-col h-[320px] ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Targeted Banking Institutions</h3>
            <span className="text-[10px] font-mono text-slate-500">Loss vs Count</span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BANK_WISE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="name" tick={{ fontSize: 8 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <YAxis tick={{ fontSize: 9 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? "#0f172a" : "#ffffff", 
                    borderColor: isDarkMode ? "#1e293b" : "#e2e8f0" 
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: "9px" }} />
                <Bar dataKey="count" name="Reported Incidents" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: High Risk Geographical Regions (State distribution bar chart) */}
        <div className={`p-5 rounded-xl border flex flex-col h-[320px] ${
          isDarkMode ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
        }`}>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">High Risk Jurisdictions</h3>
            <span className="text-[10px] font-mono text-slate-500">Geographical Scale</span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={STATE_WISE_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis type="number" tick={{ fontSize: 9 }} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <YAxis dataKey="state" type="category" tick={{ fontSize: 9 }} width={80} stroke={isDarkMode ? "#64748b" : "#94a3b8"} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? "#0f172a" : "#ffffff", 
                    borderColor: isDarkMode ? "#1e293b" : "#e2e8f0" 
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: "9px" }} />
                <Bar dataKey="complaints" name="Total Incidents" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                <Bar dataKey="active" name="Active Case Files" fill="#ef4444" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};
