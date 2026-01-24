import { useState } from "react";
import { useRegister } from "../hooks";
import { useNavigate } from "react-router-dom";
import {
  Zap,
  Mail,
  Lock,
  User,
  Chrome,
  CheckCircle,
  Shield,
  TrendingUp,
  Sparkles,
} from "lucide-react";

export const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const { mutate: register, isPending } = useRegister();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    register({ name, email, password });
  };

  const benefits = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Expert feedback on your resume, instantly",
      description:
        "Get actionable steps to revamp your resume and land more interviews using our free AI-powered tool.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Optimize your resume for screeners",
      description:
        "In 2026, your resume will almost certainly pass through an automated screener before it reaches a hiring manager.",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Beat the ATS with confidence",
      description:
        "Find out how strong your resume is at getting past ATS software and into the hands of recruiters.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl"></div>

      {/* Header */}
      <header className="relative z-10 container mx-auto px-6 py-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Zap className="w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tight">
            Resume<span className="text-violet-600">AI</span>
          </span>
        </button>
      </header>

      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Side - Benefits */}
          <div className="hidden lg:block animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Get your free ATS resume scan in{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                30 seconds
              </span>
            </h2>

            <div className="space-y-8 mt-12">
              {benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 animate-slide-in"
                  style={{ animationDelay: `${idx * 0.15}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl flex items-center justify-center text-violet-600">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border border-violet-200">
              <div className="flex items-center gap-3 mb-3">
                <Sparkles className="w-6 h-6 text-violet-600" />
                <h4 className="font-bold text-slate-900">
                  1800+ Free Resume Examples
                </h4>
              </div>
              <p className="text-slate-600">
                Get inspired by professionally crafted resume templates tailored
                for every industry.
              </p>
            </div>
          </div>

          {/* Right Side - Sign Up Form */}
          <div className="w-full max-w-md mx-auto animate-fade-in-up">
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 lg:p-10 rounded-3xl shadow-2xl border border-white/10 relative overflow-hidden">
              {/* Glow effect */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    Create a free account
                  </h1>
                  <p className="text-slate-300">
                    Start optimizing your resume today
                  </p>
                </div>

                {/* Social Sign Up */}
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-white transition-all duration-300 mb-6 shadow-lg hover:shadow-blue-600/50"
                >
                  <Chrome className="w-5 h-5" />
                  Sign up with Google
                </button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-600"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-slate-900 text-slate-400 font-medium">
                      - or -
                    </span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-slate-300 mb-2"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border-2 border-slate-700 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all outline-none text-white placeholder-slate-500"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-slate-300 mb-2"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border-2 border-slate-700 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all outline-none text-white placeholder-slate-500"
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="block text-sm font-semibold text-slate-300 mb-2"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border-2 border-slate-700 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all outline-none text-white placeholder-slate-500"
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-slate-600 bg-slate-800 text-teal-500 focus:ring-teal-500"
                      required
                    />
                    <span className="text-sm text-slate-300">
                      Get a free mentorship email, once per week, with career
                      insights that will change your career.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-3.5 rounded-xl font-bold shadow-xl shadow-teal-600/30 hover:shadow-teal-600/50 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {isPending ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Creating account...
                      </span>
                    ) : (
                      "Sign up with Email"
                    )}
                  </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-400">
                  By continuing, you agree to our{" "}
                  <button className="text-teal-400 hover:underline">
                    Privacy Policy
                  </button>{" "}
                  and{" "}
                  <button className="text-teal-400 hover:underline">
                    Terms
                  </button>
                </p>

                <p className="mt-4 text-center text-slate-300">
                  Already have an account?{" "}
                  <button
                    onClick={() => navigate("/login")}
                    className="text-teal-400 hover:text-teal-300 font-bold hover:underline"
                  >
                    Sign In
                  </button>
                </p>
              </div>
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
        
        @keyframes slideIn {
          from { 
            opacity: 0;
            transform: translateX(-20px);
          }
          to { 
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .animate-slide-in {
          animation: slideIn 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};
