import { Mail, MapPin, Globe, ExternalLink, Calendar, GraduationCap, ArrowRight, CornerDownRight, CheckCircle2 } from "lucide-react";
import { cvData } from "../data/cvData";

export default function BiodataSection() {
  const bio = cvData.biodata;
  const edu = cvData.education;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Bio Information Column */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          {/* Custom Crafted Profile Badge representing Academic Status */}
          <div className="flex items-center gap-4 border-b border-slate-100 pb-5 mb-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
              KI
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 font-sans leading-tight">
                Prof. Dr. Kamarul Imran
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">Epidemiology & Statistics</p>
              <span className="inline-flex items-center gap-1 mt-1.5 text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Accepting PhD Candidates
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed font-sans font-normal">
            {bio.summary}
          </p>

          <div className="mt-6 space-y-3 pt-5 border-t border-slate-100">
            <div className="flex items-start gap-3 text-xs">
              <Mail className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] text-slate-400 font-mono uppercase tracking-wider">Academic Correspondence</span>
                <a href={`mailto:${bio.emails[0]}`} className="text-teal-600 hover:underline hover:text-teal-700 font-medium">
                  {bio.emails[0]}
                </a>
                <span className="block text-slate-500 mt-0.5 font-sans">Secondary: {bio.emails[1]}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] text-slate-400 font-mono uppercase tracking-wider">Office Address</span>
                <span className="text-slate-600 font-sans leading-relaxed block">
                  {bio.address}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs">
              <Globe className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] text-slate-400 font-mono uppercase tracking-wider font-semibold">Websites & Directories</span>
                <div className="space-y-1.5 mt-1">
                  <a
                    href={bio.academicWebpage}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-teal-600 hover:underline font-medium"
                  >
                    Experts Directory
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={bio.personalWebpage}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-emerald-600 hover:underline font-medium"
                  >
                    Analytics & ML Hub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Research Interests */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm">
          <h4 className="text-xs font-mono uppercase tracking-widest text-teal-400 mb-4">
            Research Expertise
          </h4>
          <div className="space-y-3">
            {cvData.researchInterests.map((interest, idx) => (
              <div key={idx} className="flex gap-2 text-xs font-sans text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{interest}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Education & Qualifications Column */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <GraduationCap className="w-5 h-5 text-teal-600" />
            <h3 className="text-lg font-bold text-slate-800 font-sans">
              Educational Qualifications
            </h3>
          </div>

          <div className="relative border-l-2 border-teal-100 ml-4 space-y-8 pl-6">
            {edu.map((item, idx) => (
              <div key={idx} className="relative">
                {/* Visual marker dot */}
                <span className="absolute -left-10 top-1.5 bg-teal-50 border-2 border-teal-500 w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                </span>

                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-teal-600 mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.period}
                </div>

                <h4 className="text-base font-bold text-slate-800 leading-tight">
                  {item.degree}
                </h4>
                <p className="text-sm font-medium text-slate-500 mt-0.5">
                  {item.institution}
                </p>

                {item.specialty && (
                  <p className="text-xs font-medium text-slate-700 bg-slate-50 px-2.5 py-1 rounded inline-block mt-1.5">
                    Field: {item.specialty}
                  </p>
                )}

                {item.details && (
                  <p className="text-xs text-slate-500 leading-relaxed font-sans mt-2 italic">
                    {item.details}
                  </p>
                )}

                {item.supervisors && (
                  <div className="mt-3 bg-indigo-50/45 p-3 rounded-lg border border-indigo-500/10">
                    <span className="block text-[10px] text-indigo-500 font-mono uppercase tracking-widest mb-1.5 font-bold">
                      PhD Supervision Board (Lancaster UK)
                    </span>
                    <div className="space-y-1">
                      {item.supervisors.map((sup, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-1.5 text-xs text-slate-600 font-sans">
                          <CornerDownRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                          <span>{sup}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {item.thesisUrl && (
                  <a
                    href={item.thesisUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-teal-600 hover:text-teal-700 font-semibold mt-3.5 border-b border-transparent hover:border-teal-500 pb-0.5 transition-all"
                  >
                    View E-Prints PhD Thesis Repository
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Research Profile Index Breakdowns */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
            <Globe className="w-5 h-5 text-teal-600" />
            <h3 className="text-lg font-bold text-slate-800 font-sans">
              Verified Scholarly Databases
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cvData.researchProfiles.map((p, idx) => {
              if (p.hIndex === 0 && p.citations === 0) {
                // ORCID
                return (
                  <div key={idx} className="border border-slate-100 hover:border-slate-200 hover:bg-slate-50/50 p-4 rounded-xl transition-all">
                    <span className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase">Scholarly ID Record</span>
                    <h5 className="font-bold text-slate-800 text-sm mt-0.5">{p.name}</h5>
                    <p className="text-xs font-mono text-slate-500 truncate mt-1">ID: {p.id}</p>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-teal-600 font-semibold mt-3 hover:underline"
                    >
                      Browse Profile
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                );
              }
              return (
                <div key={idx} className="border border-slate-100 hover:border-slate-200 hover:bg-slate-50/50 p-4 rounded-xl transition-all">
                  <span className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase">{p.name} Record</span>
                  <h5 className="font-bold text-slate-800 text-sm mt-0.5">{p.name}</h5>
                  <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-50">
                    <div>
                      <span className="block text-[9px] text-slate-400 font-mono uppercase">h-index</span>
                      <span className="text-base font-bold text-teal-600 font-mono">{p.hIndex}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-slate-400 font-mono uppercase">Citations</span>
                      <span className="text-base font-bold text-indigo-600 font-mono">{p.citations.toLocaleString()}</span>
                    </div>
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-teal-600 font-semibold mt-3.5 hover:underline"
                  >
                    View Citation Metrics
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
