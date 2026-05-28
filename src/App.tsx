import { useState } from "react";
import Header from "./components/Header";
import BiodataSection from "./components/BiodataSection";
import GrantsSection from "./components/GrantsSection";
import ScholarlyWorkSection from "./components/ScholarlyWorkSection";
import AcademicRolesSection from "./components/AcademicRolesSection";
import SupervisionSection from "./components/SupervisionSection";
import AiChatbot from "./components/AiChatbot";
import OpportunityAssessor from "./components/OpportunityAssessor";
import { Landmark, ArrowRight, Award, MessageSquareHeart } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("about");

  const renderActiveSection = () => {
    switch (activeTab) {
      case "about":
        return <BiodataSection />;
      case "grants":
        return <GrantsSection />;
      case "scholarly":
        return <ScholarlyWorkSection />;
      case "roles":
        return <AcademicRolesSection />;
      case "supervision":
        return <SupervisionSection />;
      case "ai-bot":
        return <AiChatbot />;
      case "matching":
        return <OpportunityAssessor />;
      default:
        return <BiodataSection />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans flex flex-col justify-between" id="app-root">
      
      {/* Dynamic Scholarly Header & Navigation HUD */}
      <Header onNavClick={(tab) => setActiveTab(tab)} activeTab={activeTab} />

      {/* Main Responsive Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dynamic Section Wrapper */}
        <div className="focus-section animate-fade-in" id="active-canvas-block">
          {renderActiveSection()}
        </div>

        {/* Dynamic CTA Banner to lead recruiters or academics to interaction points */}
        {activeTab !== "matching" && activeTab !== "ai-bot" && (
          <div className="mt-12 bg-gradient-to-r from-teal-500/10 to-indigo-500/10 border border-teal-500/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-[9px] font-mono uppercase font-bold text-teal-600 bg-teal-50 border border-teal-200/50 px-2 py-0.5 rounded tracking-widest">
                Networking Core
              </span>
              <h4 className="text-base font-bold text-slate-800 mt-2 font-sans">
                Looking to recruit or propose a joint research grant?
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                Test your project's compatibility instantly with our AI Alignment Matcher, or chat with his electronic representative.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                onClick={() => setActiveTab("ai-bot")}
                className="bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs px-4 py-2.5 rounded-lg flex items-center gap-1 shadow-sm transition cursor-pointer"
              >
                Chat with Assistant
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActiveTab("matching")}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg flex items-center gap-1 shadow-sm transition cursor-pointer"
              >
                Evaluate Proposal
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer Block */}
      <footer className="bg-white border-t border-slate-150 py-8 text-center text-xs text-slate-400 font-mono mt-12">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-2 text-slate-450">
            <Landmark className="w-3.5 h-3.5 text-slate-350" />
            <span>School of Medical Sciences, Universiti Sains Malaysia</span>
            <span>•</span>
            <span>Department of Community Medicine</span>
          </div>
          <p className="text-[10px] text-slate-400">
            © 2026 Prof. Dr. Kamarul Imran Musa. All rights reserved. Indexed under Standford Global Top 2% Scholars.
          </p>
        </div>
      </footer>

    </div>
  );
}
