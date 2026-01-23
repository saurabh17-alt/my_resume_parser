import { useState } from "react";
import { BarChart3, TrendingUp, AlertCircle } from "lucide-react";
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow max-w-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 text-center mb-2">
            Error Loading Analysis
          </h2>
          <p className="text-gray-600 text-center">
            Please upload a resume and job description first.
          </p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow max-w-md">
          <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 text-center mb-2">
            No Analysis Available
          </h2>
          <p className="text-gray-600 text-center">
            Upload a resume and job description to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MockModeBanner />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Resume Analysis
          </h1>
          <p className="text-gray-600">
            View your resume analysis from both student and recruiter
            perspectives
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow mb-6">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab("student")}
                className={`flex items-center gap-2 px-6 py-4 font-semibold border-b-2 transition ${
                  activeTab === "student"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <TrendingUp className="w-5 h-5" />
                Student View
              </button>
              <button
                onClick={() => setActiveTab("recruiter")}
                className={`flex items-center gap-2 px-6 py-4 font-semibold border-b-2 transition ${
                  activeTab === "recruiter"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <BarChart3 className="w-5 h-5" />
                Recruiter (ATS) View
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "student" && (
              <StudentView data={analysis.studentView} />
            )}
            {activeTab === "recruiter" && (
              <RecruiterView data={analysis.recruiterView} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
