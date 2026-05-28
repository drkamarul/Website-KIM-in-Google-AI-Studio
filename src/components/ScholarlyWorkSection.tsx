import { BookOpen, Key, Link2, ExternalLink, Award, Download, Smartphone, QrCode, Search, FileText } from "lucide-react";
import { useState } from "react";
import { cvData } from "../data/cvData";

export default function ScholarlyWorkSection() {
  const books = cvData.books;
  const innovations = cvData.innovations;
  const talks = cvData.invitedTalks;
  const publications = cvData.publications;

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("All");

  const filteredPublications = publications.filter((pub) => {
    const matchesSearch = pub.citation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = selectedYear === "All" || pub.year.toString() === selectedYear;
    return matchesSearch && matchesYear;
  });

  const years = ["All", "2026", "2025", "2024"];

  return (
    <div className="space-y-10">
      
      {/* Books Showcase */}
      <div>
        <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-5">Featured Textbooks</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {books.map((book, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-12 bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center rounded-md font-bold text-xs italic shadow-sm">
                    R
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-800 leading-tight">
                      {book.title}
                    </h4>
                    <p className="text-xs font-semibold text-slate-400 font-mono mt-0.5">{book.publisher}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-sans mb-4">
                  {book.description}
                </p>

                <div className="mt-2 text-xs text-slate-500 font-mono">
                  Authors: {book.authors.join(", ")}
                </div>
              </div>

              {book.link && (
                <div className="mt-5 pt-3 border-t border-slate-50">
                  <a
                    href={book.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-teal-600 hover:text-teal-700 font-bold transition-all"
                  >
                    View Publication Portal
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Digital Health Innovations */}
      <div className="bg-gradient-to-r from-teal-900 to-indigo-950 text-white rounded-2xl p-6 md:p-8 shadow-md border border-slate-800">
        <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="bg-teal-500/20 text-teal-300 border border-teal-500/30 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase">
                Digital Health App
              </span>
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase">
                Stroke Rehab
              </span>
            </div>
            <h4 className="text-2xl font-bold bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
              CaknaStrok Education Package (CEP)
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              Prof. Kamarul directed and co-validated the <strong>CaknaStrok App</strong>, an evidence-based clinical curriculum to minimize home rehabilitation gaps for stroke survivors. Designed specifically for informal caregivers in Malaysia to improve home rehabilitation accuracy.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 shrink-0">
            <div className="flex items-center gap-2 bg-slate-950/40 p-3 rounded-xl border border-white/5">
              <Smartphone className="w-5 h-5 text-teal-400" />
              <div className="text-left">
                <span className="block text-[8px] font-mono uppercase tracking-widest text-slate-500">Google Play Store</span>
                <span className="text-xs font-semibold text-slate-300">CAKNASTROK CEP</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-slate-950/40 p-3 rounded-xl border border-white/5">
              <Smartphone className="w-5 h-5 text-indigo-400" />
              <div className="text-left">
                <span className="block text-[8px] font-mono uppercase tracking-widest text-slate-500">Apple App Store</span>
                <span className="text-xs font-semibold text-slate-300">CAKNASTROK iOS</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Invited Coaching & Keynotes */}
      <div>
        <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-5">Selected Coaching & Keynotes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {talks.map((talk, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold font-mono text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-full uppercase">
                    {talk.role}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 font-mono">{talk.date}</span>
                </div>
                <h5 className="font-bold text-slate-800 text-sm mt-2.5 leading-snug">
                  {talk.event}
                </h5>
                <p className="text-xs text-slate-500 mt-1 pb-3">{talk.org}</p>
              </div>

              {talk.link && (
                <div className="pt-2 border-t border-slate-50">
                  <a
                    href={talk.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-teal-600 hover:text-teal-700 font-medium"
                  >
                    View Official Syllabus Portal
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Searchable Publication Bibliography */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-150 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800 font-sans">
              Peer-Reviewed Publications
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Showing indexed articles on dengue forecasting, cardiovascular mortality, and nurses' clinical decision-making</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Year Filters */}
            <div className="flex items-center gap-1.5 border border-slate-200 bg-slate-50 p-1 rounded-xl">
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold font-mono transition-all ${
                    selectedYear === year
                      ? "bg-teal-500/10 text-teal-600 font-extrabold border border-teal-500/25"
                      : "text-slate-400 hover:text-slate-700 border border-transparent"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>

            {/* Keyword Search */}
            <div className="relative">
              <Search className="absolute left-3 top-2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search publications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-1 text-xs rounded-xl border border-slate-250 w-full sm:w-48 focus:outline-none focus:ring-1 focus:ring-teal-500 font-sans"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {filteredPublications.length > 0 ? (
            filteredPublications.map((pub, idx) => (
              <div
                key={pub.id}
                className="flex gap-4 p-4 border border-slate-100 hover:border-teal-500/20 hover:bg-teal-50/10 rounded-xl transition-all duration-200"
              >
                <div className="w-9 h-9 shrink-0 bg-slate-50 border border-slate-100 text-slate-400 flex items-center justify-center rounded-lg text-xs font-mono font-bold">
                  {pub.year}
                </div>
                
                <div className="flex-1 space-y-2">
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans font-medium">
                    {pub.citation}
                  </p>
                  
                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-teal-600 bg-teal-50 border border-teal-200/50 px-2 py-0.5 rounded hover:bg-teal-100 transition"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      DOI CrossRef Target: {pub.doi}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-xs text-slate-400 font-mono">
              No articles match current criteria. Try adjusting the search or year filter.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
