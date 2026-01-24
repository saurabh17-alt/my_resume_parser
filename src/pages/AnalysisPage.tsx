import { useState } from "react";
import { BarChart3, TrendingUp, AlertCircle, Sparkles } from "lucide-react";
import { StudentView, RecruiterView } from "../features/parser";
import { useLatestAnalysis } from "../hooks";
import { MockModeBanner } from "../components/MockModeBanner";

type TabType = "student" | "recruiter";

export const AnalysisPage = () => {
  const [activeTab, setActiveTab] = useState<TabType>("student");

  // Fetch analysis data
  const { data: analysis, isLoading, error } = useLatestAnalysis();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-semibold">Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl max-w-md border border-slate-200">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-3">
            Error Loading Analysis
          </h2>
          <p className="text-slate-600 text-center">
            Please upload a resume and job description first.
          </p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl max-w-md border border-slate-200">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-3">
            No Analysis Available
          </h2>
          <p className="text-slate-600 text-center">
            Upload a resume and job description to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 relative overflow-hidden">
      <MockModeBanner />

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-violet-600" />
            <span className="text-sm font-semibold text-violet-600">
              AI-Powered Insights
            </span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
            Resume{" "}
            <span
              className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent"
              style={{
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Analysis
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            View your resume analysis from both student and recruiter
            perspectives
          </p>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-fade-in-up">
          <div className="border-b border-slate-200 bg-slate-50/50">
            <div className="flex">
              <button
                onClick={() => setActiveTab("student")}
                className={`flex items-center gap-2 px-8 py-5 font-bold border-b-4 transition-all ${
                  activeTab === "student"
                    ? "border-violet-600 text-violet-600 bg-white"
                    : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-white/50"
                }`}
              >
                <TrendingUp className="w-5 h-5" />
                Student View
              </button>
              <button
                onClick={() => setActiveTab("recruiter")}
                className={`flex items-center gap-2 px-8 py-5 font-bold border-b-4 transition-all ${
                  activeTab === "recruiter"
                    ? "border-violet-600 text-violet-600 bg-white"
                    : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-white/50"
                }`}
              >
                <BarChart3 className="w-5 h-5" />
                Recruiter (ATS) View
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === "student" && (
              <StudentView data={analysis.studentView} />
            )}
            {activeTab === "recruiter" && (
              <RecruiterView data={analysis.recruiterView} />
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards 0.2s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};
