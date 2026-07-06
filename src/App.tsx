import React from "react";
import { PlatformProvider, usePlatform } from "./context/PlatformContext";
import { Sidebar } from "./components/Sidebar";
import { TopNav } from "./components/TopNav";
import { DashboardScreen } from "./components/DashboardScreen";
import { ComplaintPortalScreen } from "./components/ComplaintPortalScreen";
import { EvidenceViewerScreen } from "./components/EvidenceViewerScreen";
import { EngineScreen } from "./components/EngineScreen";
import { WorkspaceScreen } from "./components/WorkspaceScreen";
import { RepositoryScreen } from "./components/RepositoryScreen";
import { ReportGeneratorScreen } from "./components/ReportGeneratorScreen";
import { AnalyticsScreen } from "./components/AnalyticsScreen";

const MainLayout: React.FC = () => {
  const { currentView, isDarkMode } = usePlatform();

  // Render active screen
  const renderScreen = () => {
    switch (currentView) {
      case 1:
        return <DashboardScreen />;
      case 2:
        return <ComplaintPortalScreen />;
      case 3:
        return <EvidenceViewerScreen />;
      case 4:
        return <EngineScreen />;
      case 5:
        return <WorkspaceScreen />;
      case 6:
        return <RepositoryScreen />;
      case 7:
        return <ReportGeneratorScreen />;
      case 8:
        return <AnalyticsScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden select-none transition-colors duration-200 ${
      isDarkMode ? "bg-slate-950 text-slate-100 dark" : "bg-slate-100 text-slate-800"
    }`}>
      {/* Sidebar - Navigation */}
      <Sidebar />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header - Controls */}
        <TopNav />

        {/* Dynamic Screen Stage */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="h-full">
            {renderScreen()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <PlatformProvider>
      <MainLayout />
    </PlatformProvider>
  );
}
