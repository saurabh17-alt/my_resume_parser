import { CheckCircle, XCircle, TrendingUp, Lightbulb } from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { StudentView as StudentViewType } from "../../types";

interface StudentViewProps {
  data: StudentViewType;
}

export const StudentView = ({ data }: StudentViewProps) => {
  // Transform skills breakdown for radar chart
  const chartData = data.skillsBreakdown.map((skill) => ({
    category: skill.category,
    score: (skill.matched / skill.total) * 100,
  }));

  return (
    <div className="space-y-6">
      {/* Match Score Card */}
      <div className="bg-linear-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium mb-1">Overall Match Score</h3>
            <p className="text-sm opacity-90">
              How well your resume matches the job
            </p>
          </div>
          <div className="text-5xl font-bold">{data.matchScore}%</div>
        </div>
      </div>

      {/* Skills Breakdown Chart */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          Skills Breakdown
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar
                name="Match Score"
                dataKey="score"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.6}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Matched Skills */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          Matched Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.matchedSkills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <XCircle className="w-5 h-5 text-red-600" />
          Missing Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.missingSkills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Improvement Suggestions */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-600" />
          Improvement Suggestions
        </h3>
        <ul className="space-y-3">
          {data.improvementSuggestions.map((suggestion, index) => (
            <li key={index} className="flex gap-3">
              <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                {index + 1}
              </span>
              <span className="text-gray-700">{suggestion}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
