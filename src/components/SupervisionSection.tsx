import { GraduationCap, Users, User, ArrowUpRight, Search, Award } from "lucide-react";
import { useState } from "react";
import { cvData } from "../data/cvData";

export default function SupervisionSection() {
  const supervisions = cvData.supervisions;
  const [degreeFilter, setDegreeFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const degreesList = ["All", "PhD", "DrPH", "MPH", "MSc", "MCM"];

  const filteredSups = supervisions.filter((sup) => {
    const matchesDegree = degreeFilter === "All" || sup.degree === degreeFilter;
    const matchesQuery =
      sup.candidate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sup.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDegree && matchesQuery;
  });

  return (
    <div className="space-y-6">
      
      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm text-left">
          <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400">Total Supervised</span>
          <span className="text-2xl font-bold text-slate-800 font-mono mt-0.5">27+</span>
          <span className="block text-[10px] text-slate-500 font-sans mt-0.5">Postgraduate Scholars</span>
        </div>
        <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm text-left">
          <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400">Doctor of Philosophy</span>
          <span className="text-2xl font-bold text-slate-800 font-mono mt-0.5">9</span>
          <span className="block text-[10px] text-slate-500 font-sans mt-0.5">PhD Project Chairs</span>
        </div>
        <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm text-left">
          <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400">Doctor of Public Health</span>
          <span className="text-2xl font-bold text-slate-800 font-mono mt-0.5">9</span>
          <span className="block text-[10px] text-slate-500 font-sans mt-0.5">DrPH Expert Outlines</span>
        </div>
        <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm text-left">
          <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400">Main Guidances</span>
          <span className="text-2xl font-bold text-teal-600 font-mono mt-0.5">18</span>
          <span className="block text-[10px] text-teal-700 font-sans mt-0.5">As Main Supervisor</span>
        </div>
      </div>

      {/* Interactive Sub-Navigation Canvas */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-150 pb-5 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800 font-sans">
              Postgraduate Dissertation Catalogue
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Explore DrPH, PhD and Specialist research candidatures under his guidance</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Degree Filter Tabs */}
            <div className="flex border border-slate-200 bg-slate-50 p-1 rounded-xl">
              {degreesList.map((deg) => (
                <button
                  key={deg}
                  onClick={() => setDegreeFilter(deg)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold font-mono transition-all ${
                    degreeFilter === deg
                      ? "bg-teal-500/10 text-teal-600 font-extrabold border border-teal-500/20"
                      : "text-slate-400 hover:text-slate-700 border border-transparent"
                  }`}
                >
                  {deg}
                </button>
              ))}
            </div>

            {/* Keyword Search */}
            <div className="relative">
              <Search className="absolute left-3 top-2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search candidate/thesis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-1 text-xs rounded-xl border border-slate-250 w-full sm:w-48 focus:outline-none focus:ring-1 focus:ring-teal-500 font-sans"
              />
            </div>
          </div>
        </div>

        {/* Supervision Items List */}
        <div className="space-y-4">
          {filteredSups.length > 0 ? (
            filteredSups.map((sup, idx) => (
              <div
                key={idx}
                className="group border border-slate-50 hover:border-teal-500/20 hover:bg-teal-50/5 p-4.5 rounded-xl transition duration-250 flex flex-col sm:flex-row sm:items-start gap-4"
              >
                {/* Visual Label */}
                <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-slate-50 text-slate-500 border border-slate-100 group-hover:bg-teal-50 group-hover:text-teal-600 transition duration-300">
                  <GraduationCap className="w-6 h-6" />
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold font-mono text-zinc-800 text-sm">
                        {sup.candidate}
                      </span>
                      {sup.year && (
                        <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-[9px] font-bold font-mono">
                          {sup.year}
                        </span>
                      )}
                    </div>
                    
                    <span className={`text-[9px] font-mono tracking-wider px-2.5 py-0.5 rounded-full uppercase font-bold text-center border ${
                      sup.role === "main supervisor"
                        ? "bg-teal-500/10 text-teal-600 border-teal-500/10"
                        : "bg-indigo-50/70 text-indigo-600 border-indigo-500/10"
                    }`}>
                      {sup.role}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-slate-700 leading-snug font-sans">
                    {sup.title}
                  </p>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="bg-gradient-to-r from-teal-500/5 to-indigo-500/5 text-slate-700 border border-slate-150 rounded text-[9px] font-mono px-2 py-0.5">
                      Degree / Specialty: {sup.degree}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-xs text-slate-400 font-mono">
              No supervisory candidatures match your active criteria query.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
