import { Mail, Landmark, GraduationCap, Award, BookOpen, Fingerprint } from "lucide-react";
import { cvData } from "../data/cvData";

interface HeaderProps {
  onNavClick: (tab: string) => void;
  activeTab: string;
}

export default function Header({ onNavClick, activeTab }: HeaderProps) {
  const bio = cvData.biodata;
  const scholar = cvData.researchProfiles[0];
  const scopus = cvData.researchProfiles[1];

  const menuItems = [
    { id: "about", label: "Profile & History" },
    { id: "grants", label: "Research Financing" },
    { id: "scholarly", label: "Publications & Books" },
    { id: "roles", label: "Editorial & Leadership" },
    { id: "supervision", label: "Supervisions" },
    { id: "ai-bot", label: "AI Research Assistant" },
    { id: "matching", label: "Opportunity Matcher" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      {/* Top Banner with Alert/High-Status indicator */}
      <div className="bg-gradient-to-r from-teal-500 via-emerald-500 to-indigo-600 px-4 py-1.5 text-center text-xs font-semibold tracking-wider uppercase text-slate-950 flex items-center justify-center gap-2">
        <Award className="w-3.5 h-3.5 animate-bounce" />
        Honored in Stanford University's Top 2% Global Scientists List (2020 - 2025)
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          
          {/* Main Titles */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <span className="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase">
                Professor VK7
              </span>
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase">
                Public Health Expert
              </span>
            </div>
            
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-150 to-teal-400 bg-clip-text text-transparent">
              Prof. Dr. {bio.fullName}
            </h1>
            <p className="text-slate-400 text-sm font-mono mt-0.5">{bio.titles}</p>
            
            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-3 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Landmark className="w-3.5 h-3.5 text-teal-500" />
                Universiti Sains Malaysia
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-teal-500" />
                {bio.emails[0]}
              </span>
            </div>
          </div>

          {/* Quick Real-Time Metrics Corecard */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/80">
            <div className="px-3 py-1">
              <span className="block text-[10px] font-mono tracking-widest text-slate-500 uppercase">Google Scholar Citations</span>
              <span className="text-lg md:text-xl font-bold text-teal-400 font-mono">
                {scholar.citations.toLocaleString()}
              </span>
              <span className="block text-[10px] text-slate-400 font-mono">h-index: {scholar.hIndex}</span>
            </div>
            <div className="px-3 py-1 border-l border-slate-800/80">
              <span className="block text-[10px] font-mono tracking-widest text-slate-500 uppercase">Scopus Publications</span>
              <span className="text-lg md:text-xl font-bold text-indigo-400 font-mono">
                {scopus.manuscripts}
              </span>
              <span className="block text-[10px] text-slate-400 font-mono">h-index: {scopus.hIndex}</span>
            </div>
            <div className="hidden sm:block px-3 py-1 border-l border-slate-800/80">
              <span className="block text-[10px] font-mono tracking-widest text-slate-500 uppercase">Stanford List</span>
              <span className="text-lg md:text-md font-bold text-emerald-400 flex items-center gap-1 font-mono mt-0.5">
                Top 2%
              </span>
              <span className="block text-[10px] text-slate-400 font-mono">Since 2020</span>
            </div>
          </div>
        </div>

        {/* Navigation Categories */}
        <nav className="mt-6 flex flex-wrap gap-1 border-t border-slate-800/50 pt-4 overflow-x-auto no-scrollbar">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => onNavClick(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer shrink-0 whitespace-nowrap ${
                  isActive
                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/20 shadow-md font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
