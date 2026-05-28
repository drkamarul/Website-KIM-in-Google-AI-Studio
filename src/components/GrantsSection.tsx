import { Wallet, Landmark, Calendar, Search, Award, TrendingUp, DollarSign } from "lucide-react";
import { useState } from "react";
import { cvData } from "../data/cvData";

export default function GrantsSection() {
  const grants = cvData.grants;
  const [searchTerm, setSearchTerm] = useState("");

  const totalFunding = 2013816; // RM 2,013,816.00

  // Filter based on search criteria
  const filteredGrants = grants.filter(
    (g) =>
      g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.sponsor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      
      {/* Visual Analytics Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric 1 */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 p-6 rounded-2xl border border-slate-800 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400">Total Secured Funding</span>
            <Wallet className="w-5 h-5 text-teal-400" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold font-mono text-teal-400">
              RM 2,013,816.00
            </span>
            <p className="text-xs text-slate-400 mt-1">Accumulated as Principal Investigator (PI)</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500">Major Int'l Sponsor</span>
            <Landmark className="w-5 h-5 text-teal-600" />
          </div>
          <div className="mt-4">
            <span className="text-xl font-bold text-slate-800">UNICEF & UK Research</span>
            <p className="text-xs text-slate-500 mt-1">Newton-Ungku Omar Fund (MRC UK) collaborator</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500">Industry Recognition</span>
            <Award className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="mt-4">
            <span className="text-xl font-bold text-slate-800">NVIDIA AI Grant</span>
            <p className="text-xs text-slate-500 mt-1">Deep learning models on digital mammograms</p>
          </div>
        </div>
      </div>

      {/* Interactive Sponsor Share Bars */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h4 className="text-xs font-semibold font-mono uppercase tracking-wider text-slate-500 mb-6">
          Financing Distribution by Funding Entity
        </h4>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>UNICEF (Child Disability Assessment Costs in Malaysia)</span>
              <span className="font-mono text-teal-600">RM 1,200,000.00 (59.6%)</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full" style={{ width: "59.6%" }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Newton-Ungku Omar / MRC UK (Stroke Caregiver Solutions)</span>
              <span className="font-mono text-indigo-600">RM 478,000.00 (23.7%)</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: "23.7%" }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Ministry of Education FRGS (Machine Learning / Breast Cancer)</span>
              <span className="font-mono text-emerald-600">RM 138,000.00 (6.8%)</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: "6.8%" }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Universiti Sains Malaysia / Others (Bridging & RUI Index Studies)</span>
              <span className="font-mono text-slate-600">RM 197,816.00 (9.9%)</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-slate-500 rounded-full" style={{ width: "9.9%" }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Grant Projects Catalog */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-800 font-sans">
              Principal Research Projects
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Filter and navigate his active and historic grants bibliography</p>
          </div>
          
          {/* Robust search filtering */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search project or sponsor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-1.5 text-xs rounded-xl border border-slate-250 w-full sm:w-64 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredGrants.length > 0 ? (
            filteredGrants.map((project, idx) => (
              <div
                key={idx}
                className="border border-slate-100 hover:border-teal-500/20 hover:bg-teal-50/10 p-5 rounded-xl transition-all duration-200"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-slate-100 pb-3 mb-3">
                  <span className="bg-gradient-to-r from-teal-500/10 to-emerald-500/10 text-teal-700 border border-teal-500/10 px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase">
                    PI (Principal Investigator)
                  </span>
                  <span className="text-xs font-bold text-indigo-700 font-mono">
                    {project.amount}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-800 leading-snug">
                  {project.title}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-4 mt-4 text-xs text-slate-500 font-mono">
                  <span className="flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5 text-slate-400" />
                    Sponsor: <strong className="text-slate-700 font-sans">{project.sponsor}</strong>
                  </span>
                  <span className="flex items-center gap-1.5 sm:justify-end">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Period: <strong className="text-slate-700 font-sans">{project.duration}</strong>
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-xs text-slate-400 font-mono">
              No matching grants found for your search query.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
