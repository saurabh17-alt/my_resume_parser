import { Upload, FileText, CheckCircle, Zap } from "lucide-react";

export const UploadResumePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
              Upload Your{" "}
              <span
                className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent"
                style={{
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Resume
              </span>
            </h1>
            <p className="text-xl text-slate-600">
              Get instant AI-powered analysis and optimization tips
            </p>
          </div>

          {/* Upload Area */}
          <div className="bg-white/80 backdrop-blur-xl p-12 rounded-3xl shadow-2xl border-2 border-dashed border-violet-300 mb-8 animate-fade-in-up">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-violet-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Upload className="w-12 h-12 text-violet-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                Drag & Drop Your Resume
              </h2>
              <p className="text-slate-600 mb-6">
                or click to browse your files
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-700 text-white rounded-xl font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                Choose File
              </button>
              <p className="text-sm text-slate-500 mt-4">
                Supported formats: PDF, DOC, DOCX (Max 5MB)
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">
                Instant Analysis
              </h3>
              <p className="text-slate-600 text-sm">
                Get results in seconds with our AI-powered engine
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">ATS Optimized</h3>
              <p className="text-slate-600 text-sm">
                Ensure your resume passes applicant tracking systems
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Detailed Report</h3>
              <p className="text-slate-600 text-sm">
                Receive comprehensive feedback and actionable tips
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
