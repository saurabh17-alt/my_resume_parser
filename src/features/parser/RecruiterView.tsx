import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Target, FileCheck, AlertTriangle } from "lucide-react";
import type { RecruiterView as RecruiterViewType } from "../../types";

interface RecruiterViewProps {
  data: RecruiterViewType;
}

export const RecruiterView = ({ data }: RecruiterViewProps) => {
  // Transform section evaluation for bar chart
  const chartData = data.sectionEvaluation.map((section) => ({
    name: section.section,
    score: section.score,
  }));

  // Color for shortlisting decision
  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case "Recommended":
        return "bg-green-100 text-green-700 border-green-300";
      case "Maybe":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Not Recommended":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-gray-600">
              Relevance Score
            </h4>
            <Target className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {data.relevanceScore}%
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-gray-600">
              Keyword Coverage
            </h4>
            <FileCheck className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {data.keywordCoverage}%
          </p>
        </div>

        <div
          className={`p-6 rounded-xl border-2 ${getDecisionColor(data.shortlistingDecision)}`}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium">Shortlisting Decision</h4>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <p className="text-2xl font-bold">{data.shortlistingDecision}</p>
        </div>
      </div>

      {/* ATS Explanation */}
      <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          ATS Analysis
        </h3>
        <p className="text-blue-800">{data.atsExplanation}</p>
      </div>

      {/* Section Evaluation Chart */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Section-wise Evaluation
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.score >= 70
                        ? "#22c55e"
                        : entry.score >= 50
                          ? "#eab308"
                          : "#ef4444"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Section Feedback */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Detailed Feedback
        </h3>
        <div className="space-y-4">
          {data.sectionEvaluation.map((section, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-4">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-semibold text-gray-800">
                  {section.section}
                </h4>
                <span className="text-sm font-medium text-gray-600">
                  {section.score}%
                </span>
              </div>
              <p className="text-gray-600 text-sm">{section.feedback}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Keyword Matches */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Keyword Analysis
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {data.keywordMatches.map((keyword, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 p-3 rounded-lg ${
                keyword.found
                  ? "bg-green-50 border border-green-200"
                  : "bg-gray-50 border border-gray-200"
              }`}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  keyword.found ? "bg-green-500" : "bg-gray-400"
                }`}
              />
              <span
                className={`text-sm ${keyword.found ? "text-green-900" : "text-gray-600"}`}
              >
                {keyword.keyword}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
