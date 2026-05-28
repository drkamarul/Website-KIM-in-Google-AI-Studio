import { Award, ShieldAlert, CheckSquare, Users, BookOpen, ExternalLink, Calendar, Landmark, BookCopy, Globe } from "lucide-react";
import { cvData } from "../data/cvData";

export default function AcademicRolesSection() {
  const editorial = cvData.editorialRoles;
  const reviewers = cvData.adHocReviewer;
  const orgs = cvData.orgsAndCommittees;
  const collabs = cvData.collaborations;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Left Block - Editorial Roles & Reviewers */}
      <div className="lg:col-span-6 space-y-6">
        
        {/* Editorial Boards */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <BookCopy className="w-5 h-5 text-teal-600" />
            <h3 className="text-lg font-bold text-slate-800 font-sans">
              Editorial Board Officers
            </h3>
          </div>

          <div className="space-y-4">
            {editorial.map((item, idx) => (
              <div key={idx} className="border border-slate-50 p-4 rounded-xl flex items-start gap-3 hover:bg-slate-50/50 transition">
                <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0 mt-2"></span>
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-mono tracking-wider font-extrabold uppercase text-teal-600 bg-teal-50 px-2 py-0.5 rounded">
                    {item.role}
                  </span>
                  <h4 className="font-bold text-slate-800 text-sm mt-1.5 leading-snug">
                    {item.journal}
                  </h4>
                  {item.period && <p className="text-[10px] text-slate-400 font-mono mt-0.5">{item.period}</p>}
                  
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-teal-600 hover:underline mt-2.5 font-semibold"
                    >
                      View Editorial Board Profile
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ad-Hoc Reviewer list */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-4">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-800 font-sans">
              Peer Reviewer Engagements
            </h3>
          </div>
          <p className="text-xs text-slate-500 mb-4 font-sans">Invited expert referee on epidemiologic forecasting, clinical data structures, and patient preferences:</p>

          <div className="flex flex-wrap gap-2">
            {reviewers.map((reviewer, idx) => (
              <span
                key={idx}
                className="bg-slate-50 border border-slate-150 text-slate-700 text-xs px-3 py-1.5 rounded-lg font-medium font-sans"
              >
                {reviewer}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right Block - Assessor Appointments, Collaborations, Organizations */}
      <div className="lg:col-span-6 space-y-6">
        
        {/* National & International Collaborations */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-4">
            <Users className="w-5 h-5 text-teal-400" />
            <h3 className="text-lg font-bold text-white font-sans">
              Consortium Collaborations
            </h3>
          </div>

          <div className="space-y-4">
            {collabs.map((collab, idx) => (
              <div key={idx} className="border-b border-slate-800/80 pb-4 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-bold font-mono text-teal-400 uppercase tracking-widest">
                    {collab.role}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{collab.period}</span>
                </div>
                <h5 className="font-semibold text-slate-200 text-xs sm:text-sm mt-1.5 leading-relaxed font-sans">
                  {collab.project}
                </h5>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Organizations checklist */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <Landmark className="w-5 h-5 text-teal-600" />
            <h3 className="text-lg font-bold text-slate-800 font-sans">
              Councils & Professional Societies
            </h3>
          </div>

          <div className="space-y-3.5 max-h-96 overflow-y-auto pr-2 no-scrollbar">
            {orgs.map((org, idx) => (
              <div key={idx} className="flex gap-2.5 items-start text-xs font-sans text-slate-650">
                <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{org}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
