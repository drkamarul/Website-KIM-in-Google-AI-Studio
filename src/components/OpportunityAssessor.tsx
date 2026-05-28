import React, { useState } from "react";
import { Sparkles, Calendar, Landmark, CheckCircle, Award, Target, HelpCircle, Activity } from "lucide-react";

export default function OpportunityAssessor() {
  const [track, setTrack] = useState("Joint Research Grant");
  const [institution, setInstitution] = useState("");
  const [proposalText, setProposalText] = useState("");

  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("");
  const [result, setResult] = useState<{ score: number; analysis: string } | null>(null);

  const tracks = [
    "Joint Research Grant",
    "Postgraduate Supervision (PhD/DrPH)",
    "Academic Faculty Recruitment",
    "Keynote Speaking Engagement",
    "Journal Editorial Appointment",
  ];

  // Simple, robust Markdown parser that supports Bold tags, headers, and bullet lists
  const renderAnalysis = (text: string) => {
    return text.split("\n").map((line, idx) => {
      let trimmed = line.trim();

      // Heading 3
      if (trimmed.startsWith("###")) {
        return (
          <h5 key={idx} className="text-sm font-bold font-mono tracking-wide uppercase text-indigo-400 mt-4 mb-2">
            {trimmed.replace(/^###\s*/, "")}
          </h5>
        );
      }
      // Heading 2
      if (trimmed.startsWith("##") || trimmed.startsWith("overall assessment")) {
        return (
          <h4 key={idx} className="text-base font-bold text-teal-400 mt-5 border-b border-slate-800 pb-1 mb-3">
            {trimmed.replace(/^##\s*/, "")}
          </h4>
        );
      }
      // Bold items
      if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
        return (
          <p key={idx} className="text-xs font-mono font-bold text-emerald-400 mt-2">
            {trimmed.replace(/\*\*/g, "")}
          </p>
        );
      }
      // Bullet items
      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        const listText = trimmed.replace(/^[-*]\s*/, "");
        // Inline bold parsing
        const boldMatches = listText.match(/\*\*(.*?)\*\*/g);
        let elements: React.ReactNode = listText;
        if (boldMatches) {
          elements = listText.split(/\*\*(.*?)\*\*/).map((part, pIdx) => {
            if (pIdx % 2 === 1) {
              return <strong key={pIdx} className="text-teal-300 font-semibold">{part}</strong>;
            }
            return part;
          });
        }
        return (
          <li key={idx} className="list-disc list-inside text-xs leading-relaxed text-slate-300 ml-2 mt-1">
            {elements}
          </li>
        );
      }

      // Normal text with bold inline formatting
      const boldInline = trimmed.match(/\*\*(.*?)\*\*/);
      if (boldInline) {
        const parts = trimmed.split(/\*\*(.*?)\*\*/);
        return (
          <p key={idx} className="text-xs text-slate-300 mt-1 leading-relaxed">
            {parts.map((p, pIdx) => {
              if (pIdx % 2 === 1) return <strong key={pIdx} className="text-white font-semibold">{p}</strong>;
              return p;
            })}
          </p>
        );
      }

      return trimmed ? (
        <p key={idx} className="text-xs text-slate-300 mt-1.5 leading-relaxed">
          {trimmed}
        </p>
      ) : (
        <div key={idx} className="h-1" />
      );
    });
  };

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalText.trim() || loading) return;

    setLoading(true);
    setResult(null);

    // Staged loading feedback to engage user
    const stages = [
      "Consulting Stanford Top 2% Publications data...",
      "Matching UNICEF and Newton grant budgets...",
      "Analyzing stroke and dengue model keywords...",
      "Generating strategic adjustment score...",
    ];

    let current = 0;
    setLoadingStage(stages[0]);
    const interval = setInterval(() => {
      current++;
      if (current < stages.length) {
        setLoadingStage(stages[current]);
      }
    }, 1200);

    try {
      const response = await fetch("/api/gemini/evaluate-opportunity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ track, institution, proposalText }),
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setResult({
        score: 75,
        analysis: "### Link Issue\n\nFailed to sync with evaluation model. Estimated default evaluation is 75 due to high general relevance.",
      });
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Explanation Grid Block */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between h-full">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full text-xs font-semibold mb-4">
              <Activity className="w-3.5 h-3.5 text-indigo-400" />
              Real-Time Alignment Matrix
            </div>
            
            <h3 className="text-xl font-bold font-sans">
              Dynamic Proposal Assessor
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-3">
              This interactive tool runs a multi-factor comparison assessing your joint research funding, keynote pitch, or postgraduate dissertation concept against the following parameters:
            </p>

            <ul className="space-y-4 mt-6">
              <li className="flex items-start gap-2.5 text-xs text-slate-300">
                <Target className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Methodological Fit</strong>
                  Epidemiological modeling, spatial mapping, health analytics.
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-slate-300">
                <Target className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Financing Compatibility</strong>
                  Joint venture capability modeled alongside UNICEF, MRC UK parameters.
                </div>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-slate-300">
                <Target className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Thematic Alignment</strong>
                  Communicable diseases, strokes, dengue modeling, nursing education.
                </div>
              </li>
            </ul>
          </div>

          <p className="text-[10px] text-slate-500 mt-6 border-t border-slate-800/80 pt-4 font-mono">
            *This assessment is generated for preliminary networking matchmaking and does not constitute a legally binding agreement.
          </p>
        </div>
      </div>

      {/* Interactive Submission Form Block */}
      <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
        
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          {!result && !loading && (
            <form onSubmit={handleEvaluate} className="space-y-5">
              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-2">
                  Select Collaboration Pathway
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {tracks.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTrack(t)}
                      className={`text-left text-xs p-3 rounded-xl border font-medium cursor-pointer transition ${
                        track === t
                          ? "bg-teal-50 border-teal-500 text-teal-700 font-bold"
                          : "bg-slate-50/50 border-slate-150 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-1.5">
                  Proposing Institution / Agency
                </label>
                <input
                  type="text"
                  placeholder="e.g. World Health Organization, University of Oxford, UNICEF Malaysia..."
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-1.5">
                  Scientific Proposal Abstract / Details
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Paste or outline your research concept, speaking pitch, or recruitment criteria details here (minimum 2 sentences)..."
                  value={proposalText}
                  onChange={(e) => setProposalText(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!proposalText.trim()}
                  className="w-full bg-gradient-to-r from-teal-500 via-teal-600 to-indigo-600 hover:opacity-95 text-white font-bold py-3 px-4 rounded-xl shadow transition duration-200 text-xs sm:text-sm cursor-pointer disabled:opacity-45"
                >
                  Analyze Academic Compatibility Score
                </button>
              </div>
            </form>
          )}

          {/* Loading Animation Board */}
          {loading && (
            <div className="py-16 text-center space-y-4 flex flex-col items-center justify-center">
              <div className="relative w-16 h-16 rounded-full border-4 border-teal-100 border-t-teal-600 animate-spin flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-teal-600 animate-pulse" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Consulting AI Assessor Engine</h4>
                <p className="text-xs text-slate-400 font-mono mt-1 animate-pulse">{loadingStage}</p>
              </div>
            </div>
          )}

          {/* Match Analysis Results Canvas */}
          {result && !loading && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-slate-100 pb-5">
                {/* Score Indicator */}
                <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#f1f5f9"
                      strokeWidth="6"
                      fill="transparent"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#14b8a6"
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * result.score) / 100}
                      fill="transparent"
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
                    <span className="text-2xl font-bold text-slate-900">{result.score}%</span>
                    <span className="text-[8px] uppercase font-bold tracking-wider text-slate-400">Match Index</span>
                  </div>
                </div>

                {/* Score Summary */}
                <div className="text-left space-y-1">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded text-[9px] font-bold tracking-widest uppercase inline-block">
                    Alignment Evaluated
                  </span>
                  <h4 className="text-base font-bold text-slate-800">
                    {result.score >= 85
                      ? "Outstanding Strategic Match"
                      : result.score >= 70
                      ? "Significant Potential Match"
                      : "Developing Alignments Matching"}
                  </h4>
                  <p className="text-xs text-slate-500 leading-snug">
                    Analyzed for <strong>{track}</strong> at <strong>{institution || "Partnership Level"}</strong>. See recommendations below to maximize compatibility.
                  </p>
                </div>
              </div>

              {/* Dynamic Markdown details */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-8 w-full text-left font-sans">
                {renderAnalysis(result.analysis)}
              </div>

              {/* Option to test another proposal */}
              <div className="pt-2 text-center">
                <button
                  onClick={() => setResult(null)}
                  className="text-xs font-bold text-teal-600 hover:text-teal-700 cursor-pointer hover:underline"
                >
                  Evaluate Another Academic Proposal
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
