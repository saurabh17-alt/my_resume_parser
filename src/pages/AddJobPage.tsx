import { Briefcase, Target, TrendingUp, Sparkles } from "lucide-react";

export const AddJobPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span className="text-sm font-semibold text-teal-600">
                Job Matching
              </span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
              Add Job{" "}
              <span
                className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent"
                style={{
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Description
              </span>
            </h1>
            <p className="text-xl text-slate-600">
              Match your resume against specific job requirements
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-slate-200 mb-8 animate-fade-in-up">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  Job Title
                </label>
                <input
                  type="text"
                  placeholder="e.g., Senior Software Engineer"
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Tech Corp"
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-2">
                  Job Description
                </label>
                <textarea
                  rows={8}
                  placeholder="Paste the full job description here..."
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all outline-none resize-none"
                ></textarea>
              </div>

              <button className="w-full px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-700 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                Analyze Match
              </button>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Perfect Match</h3>
              <p className="text-slate-600 text-sm">
                See how well your resume aligns with job requirements
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Score Boost</h3>
              <p className="text-slate-600 text-sm">
                Get tips to improve your match score instantly
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Career Growth</h3>
              <p className="text-slate-600 text-sm">
                Identify skills gaps and development opportunities
              </p>
            </div>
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
          animation: fadeInUp 0.6s ease-out forwards 0.2s;
          opacity: 0;
        }
        
        .animate-slide-up {
          animation: slideUp 0.6s ease-out forwards 0.4s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};
