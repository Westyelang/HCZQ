import React, { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Wifi, Battery, Signal } from "lucide-react";
import { RiskAlertsPage } from "./pages/RiskAlertsPage";
import { InstitutionalClientPage } from "./pages/InstitutionalClientPage";
import { BusinessAnalysisPage } from "./pages/BusinessAnalysisPage";
import { AppsEntryPage } from "./pages/AppsEntryPage";

export default function App() {
  const [currentView, setCurrentView] = useState<
    "apps_entry" | "fund_penetration" | "risk_alerts" | "institutional_client" | "business_analysis"
  >("apps_entry");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col overflow-auto">
      <div className="flex-1 min-h-[4vh] sm:min-h-[8vh] shrink-0"></div>

      {/* Mobile Device Container */}
      <div className="relative w-[480px] h-[956px] shrink-0 mx-auto bg-gradient-to-br from-[#FDFBF7] to-[#F4F1E8] text-[#333] font-sans selection:bg-gold/30 selection:text-[#8B7355] rounded-[55px] shadow-2xl overflow-hidden border-[12px] border-gray-950 flex flex-col transition-all [transform:translateZ(0)]">
        {/* Dynamic Island (Visual only for desktop iframe) */}
        <div className="block absolute top-[12px] left-1/2 -translate-x-1/2 w-[126px] h-[35px] bg-gray-950 rounded-full z-[100] pointer-events-none"></div>

        {/* Status Bar */}
        <div className="absolute top-[20px] left-0 right-0 px-9 flex justify-between items-center z-[110] text-[11.5px] font-extrabold text-[#333] pointer-events-none select-none tracking-tight">
          {/* Time */}
          <span className="font-bold">09:41</span>
          
          {/* Icons Group */}
          <div className="flex items-center gap-1.5">
            <Signal size={13} className="stroke-[2.5]" />
            <span className="text-[9.5px] font-black tracking-tighter">5G</span>
            <Wifi size={13} className="stroke-[2.5]" />
            <div className="flex items-center gap-0.5">
              <span className="text-[9px] font-black mr-0.5">100%</span>
              <div className="relative">
                <Battery size={15} className="stroke-[2.5]" />
              </div>
            </div>
          </div>
        </div>

        {/* Top Navigation / App Header */}
        <header className="px-5 pt-[76px] pb-4 flex justify-between items-center bg-[#FDFBF7]/90 backdrop-blur-md z-40 sticky top-0 border-b border-[#E5E0D8]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center text-white font-bold text-[11px] shadow-sm tracking-widest">
              HC
            </div>
            <h1 className="text-[17px] font-bold text-[#333] tracking-tight flex items-center">
              华创证券{" "}
              <span className="font-medium text-gold ml-1.5 border-l border-gold/30 pl-1.5 text-[16px]">
                管理支持智能体
              </span>
            </h1>
          </div>
        </header>

        {/* Main Content Area (Scrollable) */}
        <div
          className={`flex-1 scrollbar-hide flex flex-col min-h-0 ${
            currentView === "institutional_client" || currentView === "business_analysis"
              ? "overflow-hidden"
              : "overflow-y-auto pb-[80px]"
          }`}
        >
          <AnimatePresence mode="wait">
            {currentView === "apps_entry" && (
              <AppsEntryPage
                key="apps_entry"
                onNavigate={(view) => setCurrentView(view)}
              />
            )}
            {currentView === "fund_penetration" && (
              <div
                key="fund_penetration"
                className="flex-1 flex items-center justify-center text-gray-500 font-medium"
              >
                资金穿透建设中...
              </div>
            )}
            {currentView === "risk_alerts" && (
              <RiskAlertsPage
                key="risk_alerts"
                onBack={() => setCurrentView("apps_entry")}
                onTaskSelect={(task) => {}}
              />
            )}
            {currentView === "institutional_client" && (
              <InstitutionalClientPage
                key="institutional_client"
                onBack={() => setCurrentView("apps_entry")}
                onTaskSelect={(task) => {}}
              />
            )}
            {currentView === "business_analysis" && (
              <BusinessAnalysisPage
                key="business_analysis"
                onBack={() => setCurrentView("apps_entry")}
                onTaskSelect={(task) => {}}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Navigation (Only on Apps Entry and Fund Penetration) */}
        {(currentView === "apps_entry" ||
          currentView === "fund_penetration") && (
          <div className="absolute bottom-0 w-full bg-white/95 backdrop-blur-md border-t border-[#E5E0D8] px-6 py-4 flex justify-around items-center z-50 pb-6 sm:pb-6 sm:rounded-b-[40px]">
            <button
              onClick={() => {}}
              className="flex flex-col items-center gap-1 transition-all text-gray-400 cursor-default"
            >
              <div className="p-1.5 rounded-xl">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <span className="text-[10px] font-bold">资金穿透</span>
            </button>
            <button
              onClick={() => setCurrentView("apps_entry")}
              className={`flex flex-col items-center gap-1 transition-all ${
                currentView === "apps_entry"
                  ? "text-[#8B7355]"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <div
                className={`p-1.5 rounded-xl ${currentView === "apps_entry" ? "bg-[#8B7355]/10 text-[#8B7355]" : ""}`}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
              </div>
              <span
                className={`text-[10px] font-bold ${currentView === "apps_entry" ? "text-[#8B7355]" : ""}`}
              >
                应用
              </span>
            </button>
          </div>
        )}
      </div>
      <div className="flex-1 min-h-[4vh] sm:min-h-[8vh] shrink-0"></div>
    </div>
  );
}
