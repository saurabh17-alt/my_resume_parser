import { Link } from "react-router-dom";
import {
  FileText,
  Upload,
  BarChart,
  TrendingUp,
  Zap,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { MockModeBanner } from "../components/MockModeBanner";

export const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 relative overflow-hidden">
      <MockModeBanner />

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-violet-600" />
              <span className="text-sm font-semibold text-violet-600">
                Welcome Back
              </span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
              Your Resume{" "}
              <span
                className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent"
                style={{
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Dashboard
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Analyze your resume, track improvements, and land your dream job
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-slide-up">
            <div className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-violet-600" />
                </div>
                <span className="text-2xl font-bold text-violet-600">92%</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">ATS Score</h3>
              <p className="text-sm text-slate-600">
                Your resume compatibility
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl">
                  <FileText className="w-6 h-6 text-teal-600" />
                </div>
                <span className="text-2xl font-bold text-teal-600">3</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Resumes</h3>
              <p className="text-sm text-slate-600">Uploaded and analyzed</p>
            </div>

            <div className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-2xl font-bold text-purple-600">12</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">
                Improvements
              </h3>
              <p className="text-sm text-slate-600">Suggested optimizations</p>
            </div>
          </div>

          {/* Action Cards */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Link
              to="/upload-resume"
              className="group bg-gradient-to-br from-violet-600 to-purple-700 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="p-3 bg-white/20 rounded-xl w-fit mb-4">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Upload Resume
                </h2>
                <p className="text-violet-100 mb-4">
                  Upload and analyze your resume with AI
                </p>
                <div className="flex items-center gap-2 text-white font-semibold group-hover:gap-3 transition-all">
                  Get Started <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>

            <Link
              to="/add-job"
              className="group bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-100/50 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="p-3 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl w-fit mb-4">
                  <FileText className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Add Job
                </h2>
                <p className="text-slate-600 mb-4">
                  Match your resume with job descriptions
                </p>
                <div className="flex items-center gap-2 text-teal-600 font-semibold group-hover:gap-3 transition-all">
                  Add Now <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>

            <Link
              to="/analysis"
              className="group bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100/50 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl w-fit mb-4">
                  <BarChart className="w-8 h-8 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  View Analysis
                </h2>
                <p className="text-slate-600 mb-4">
                  See detailed resume insights and tips
                </p>
                <div className="flex items-center gap-2 text-purple-600 font-semibold group-hover:gap-3 transition-all">
                  View Details <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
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
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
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
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-up {
          animation: slideUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
