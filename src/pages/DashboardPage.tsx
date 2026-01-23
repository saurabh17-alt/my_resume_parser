import { Link } from "react-router-dom";
import { FileText, Upload, BarChart } from "lucide-react";
import { MockModeBanner } from "../components/MockModeBanner";

export const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <MockModeBanner />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/upload-resume"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Upload className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Upload Resume
                </h2>
                <p className="text-gray-600">Upload your resume for analysis</p>
              </div>
            </div>
          </Link>

          <Link
            to="/add-job"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Add Job</h2>
                <p className="text-gray-600">Add a job description</p>
              </div>
            </div>
          </Link>

          <Link
            to="/analysis"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <BarChart className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  View Analysis
                </h2>
                <p className="text-gray-600">See your resume analysis</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
