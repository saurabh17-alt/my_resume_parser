import {
  ArrowRight,
  PlayCircle,
  Zap,
  Shield,
  CheckCircle,
  TrendingUp,
  MoreHorizontal,
  Upload,
  FileText,
  Search,
  Sparkles,
  Target,
  Key,
  BarChart3,
  Users,
  RefreshCw,
  Briefcase,
  GraduationCap,
  Lock,
  FileCheck,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const companies = [
    { icon: "⚡", name: "Velocity" },
    { icon: "🔗", name: "Nexus" },
    { icon: "📈", name: "Orbit" },
    { icon: "📚", name: "Stack" },
    { icon: "💫", name: "Pulse" },
  ];

  const steps = [
    {
      number: "01",
      title: "Upload Resume",
      description: "Upload your resume in PDF or DOCX format.",
      icon: <Upload className="w-6 h-6" />,
      color: "from-violet-500 to-purple-600",
    },
    {
      number: "02",
      title: "Add Job Description",
      description: "Paste or upload the job description you're applying for.",
      icon: <FileText className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-600",
    },
    {
      number: "03",
      title: "Get Instant Analysis",
      description:
        "Our AI analyzes your resume against ATS rules and job requirements.",
      icon: <Search className="w-6 h-6" />,
      color: "from-teal-500 to-emerald-600",
    },
    {
      number: "04",
      title: "Improve & Apply",
      description:
        "Get clear recommendations to optimize your resume and increase match score.",
      icon: <Sparkles className="w-6 h-6" />,
      color: "from-amber-500 to-orange-600",
    },
  ];

  const features = [
    {
      icon: <FileCheck className="w-7 h-7" />,
      title: "ATS Compatibility Score",
      description:
        "Check how well your resume performs against Applicant Tracking Systems.",
      gradient: "from-violet-500 to-purple-600",
    },
    {
      icon: <Target className="w-7 h-7" />,
      title: "Skill Gap Analysis",
      description: "Identify missing skills compared to the job description.",
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      icon: <Key className="w-7 h-7" />,
      title: "Keyword Optimization",
      description: "See which keywords to add, remove, or prioritize.",
      gradient: "from-teal-500 to-emerald-600",
    },
    {
      icon: <BarChart3 className="w-7 h-7" />,
      title: "Resume Match Percentage",
      description:
        "Get a clear score showing how closely your resume matches the job role.",
      gradient: "from-amber-500 to-orange-600",
    },
    {
      icon: <Sparkles className="w-7 h-7" />,
      title: "Actionable Recommendations",
      description: "Receive specific suggestions—not generic advice.",
      gradient: "from-pink-500 to-rose-600",
    },
    {
      icon: <FileText className="w-7 h-7" />,
      title: "AI-Generated Summary Report",
      description:
        "A concise report highlighting strengths, gaps, and next steps.",
      gradient: "from-indigo-500 to-purple-600",
    },
  ];

  const reportFeatures = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "ATS Match Score",
      description: "A percentage score showing resume-job alignment.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Skill Match Breakdown",
      description:
        "Matched skills, missing skills, and optional/good-to-have skills.",
    },
    {
      icon: <Key className="w-6 h-6" />,
      title: "Keyword Suggestions",
      description: "Exact keywords recruiters and ATS look for.",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Resume Improvement Tips",
      description: "Formatting, wording, and section-level improvements.",
    },
  ];

  const targetAudience = [
    {
      icon: <GraduationCap className="w-10 h-10" />,
      title: "Students & Freshers",
      description: "Understand what skills recruiters expect.",
      color: "violet",
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "Working Professionals",
      description: "Tailor your resume for specific job roles.",
      color: "blue",
    },
    {
      icon: <RefreshCw className="w-10 h-10" />,
      title: "Career Switchers",
      description: "Identify skill gaps and learning paths.",
      color: "teal",
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Recruiters & HR Teams",
      description: "Quickly evaluate resume-job alignment.",
      color: "amber",
    },
  ];

  const benefits = [
    { text: "No generic resume tips", highlight: false },
    { text: "Job-specific recommendations", highlight: true },
    { text: "Instant results", highlight: true },
    { text: "Secure & private", highlight: true },
    { text: "Powered by AI & NLP", highlight: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">
      {/* Header */}
      <header
        className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <nav className="container mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-violet-500/20">
                <Zap className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight">
                Resume<span className="text-violet-600">AI</span>
              </span>
            </div>

            <ul className="hidden lg:flex items-center gap-10 text-sm font-semibold text-slate-700">
              <li>
                <a
                  href="#features"
                  className="hover:text-violet-600 transition-colors relative group"
                >
                  Features
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-600 group-hover:w-full transition-all"></span>
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="hover:text-violet-600 transition-colors relative group"
                >
                  How it Works
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-600 group-hover:w-full transition-all"></span>
                </a>
              </li>
              <li>
                <a
                  href="#who-is-this-for"
                  className="hover:text-violet-600 transition-colors relative group"
                >
                  Who's This For
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-600 group-hover:w-full transition-all"></span>
                </a>
              </li>
            </ul>

            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => navigate("/login")}
                className="text-sm font-semibold hover:text-violet-600 transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate("/register")}
                className="bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 transition-all hover:scale-105 active:scale-100"
              >
                Get Started Free
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden pt-4 pb-6 space-y-4">
              <a
                href="#features"
                className="block text-slate-700 font-semibold"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="block text-slate-700 font-semibold"
              >
                How it Works
              </a>
              <a
                href="#who-is-this-for"
                className="block text-slate-700 font-semibold"
              >
                Who's This For
              </a>
              <div className="pt-4 space-y-2">
                <button
                  onClick={() => navigate("/login")}
                  className="block w-full text-center py-2 font-semibold"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="block w-full text-center bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3 rounded-xl font-bold"
                >
                  Get Started Free
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <main className="pt-24">
        <section className="container mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="max-w-2xl animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-sm font-bold mb-6 animate-slide-down">
                <Sparkles className="w-4 h-4" />
                AI-Powered Resume Analysis
              </div>

              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight mb-5 animate-slide-up">
                Optimize Your Resume.{" "}
                <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-teal-500 bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                  Beat the ATS.
                </span>{" "}
                Get Hired Faster.
              </h1>

              <p className="text-lg lg:text-xl text-slate-600 mb-8 leading-relaxed animate-fade-in-delay">
                Upload your resume and job description to instantly check ATS
                compatibility, identify skill gaps, and get AI-powered
                recommendations to improve your chances of getting shortlisted.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-slide-up-delay">
                <button
                  onClick={() => navigate("/upload-resume")}
                  className="group bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-3.5 rounded-xl font-semibold text-base flex items-center justify-center gap-2 shadow-xl shadow-violet-600/25 hover:shadow-violet-600/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  Upload Resume & Job Description
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white border-2 border-slate-200 px-6 py-3.5 rounded-xl font-semibold text-base flex items-center justify-center gap-2 hover:border-violet-300 hover:bg-violet-50 transition-all">
                  <PlayCircle className="w-6 h-6 text-violet-600" />
                  View Sample Report
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600" />
                  No sign-up required
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-teal-600" />
                  Takes less than 30 seconds
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-teal-600" />
                  ATS-friendly analysis
                </div>
              </div>
            </div>

            {/* Preview Card */}
            <div className="relative lg:ml-auto">
              <div className="absolute -inset-10 bg-gradient-to-tr from-violet-600/20 via-purple-600/20 to-teal-500/20 blur-3xl rounded-full opacity-60"></div>

              <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 lg:p-8 shadow-2xl border border-white/10 overflow-hidden animate-float">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base">
                        Resume Analysis
                      </h3>
                      <p className="text-slate-400 text-sm flex items-center gap-2 mt-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse"></span>
                        Live Preview
                      </p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-slate-700 flex items-center justify-center hover:border-slate-600 transition-colors cursor-pointer">
                    <MoreHorizontal className="w-5 h-5 text-slate-400" />
                  </div>
                </div>

                <div
                  className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 mb-8 border border-white/5"
                  style={{
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                  }}
                >
                  <div className="flex items-end justify-between mb-4">
                    <span className="text-slate-300 text-sm font-semibold">
                      ATS Match Score
                    </span>
                    <div className="text-right">
                      <span className="text-4xl font-black bg-gradient-to-r from-teal-400 to-emerald-500 bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                        94%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-4 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-1000 shadow-lg shadow-teal-500/50"
                      style={{ width: "94%" }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-5">
                  {[
                    {
                      label: "Keyword Match",
                      value: 88,
                      color: "from-violet-500 to-purple-600",
                    },
                    {
                      label: "Experience Relevance",
                      value: 92,
                      color: "from-teal-500 to-emerald-600",
                    },
                    {
                      label: "Format Quality",
                      value: 96,
                      color: "from-blue-500 to-cyan-600",
                    },
                  ].map((metric, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-3">
                        <span className="text-slate-400 uppercase tracking-wider font-bold">
                          {metric.label}
                        </span>
                        <span className="text-white font-bold text-base">
                          {metric.value}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${metric.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${metric.value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl shadow-2xl flex items-center justify-center text-white border-4 border-slate-900 group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl shadow-2xl flex items-center justify-center text-white border-4 border-slate-900 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-8 h-8" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="container mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Improve Your Resume?
            </h2>
            <p className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Start optimizing your resume today and increase your chances of
              landing interviews.
            </p>

            <button
              onClick={() => navigate("/upload-resume")}
              className="group bg-gradient-to-r from-violet-600 to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-3 shadow-xl shadow-violet-600/30 hover:shadow-violet-600/50 transition-all hover:-translate-y-0.5 active:translate-y-0 mx-auto"
            >
              Upload Resume & Job Description
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-base text-slate-500 mt-8 font-medium">
              Your data is safe with us. Uploaded resumes and job descriptions
              are processed securely and never shared.
            </p>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-12 border-y border-slate-200 bg-white">
          <div className="container mx-auto px-6 lg:px-8">
            <p className="text-center text-slate-500 text-sm font-bold uppercase tracking-widest mb-8">
              Trusted by applicants at the world's best companies
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-16 opacity-50 hover:opacity-100 transition-all duration-500">
              {companies.map((company, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <span className="text-2xl">{company.icon}</span>
                  <span className="text-lg font-bold text-slate-800">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          className="container mx-auto px-6 lg:px-8 py-16 lg:py-24"
          id="how-it-works"
        >
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600">
              Get started in four simple steps and transform your resume into an
              interview-winning document.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative group animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-violet-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center text-white shadow-lg`}
                    >
                      {step.icon}
                    </div>
                    <span className="text-5xl font-black text-slate-100">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-1 bg-gradient-to-r from-violet-400 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section
          className="bg-gradient-to-b from-slate-50 to-white py-16 lg:py-24"
          id="features"
        >
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Key Features
              </h2>
              <p className="text-lg text-slate-600">
                AI-powered resume insights that recruiters actually care about.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-transparent hover:shadow-xl transition-all duration-300 group relative overflow-hidden animate-fade-in-up hover:-translate-y-1"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div
                    className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}
                  ></div>
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 text-white shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What You'll Get Section */}
        <section className="container mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What You'll Get in the Report
            </h2>
            <p className="text-lg text-slate-600">
              A comprehensive analysis with recruiter-friendly summaries and
              actionable next steps.
            </p>
          </div>

          <div className="max-w-5xl mx-auto bg-gradient-to-br from-violet-50 via-purple-50 to-teal-50 rounded-3xl p-8 lg:p-12 border-2 border-violet-200 shadow-2xl animate-fade-in-up">
            <div className="grid md:grid-cols-2 gap-10">
              {reportFeatures.map((feature, idx) => (
                <div key={idx} className="flex gap-5">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-violet-600 flex-shrink-0 shadow-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                    <p className="text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t-2 border-violet-200">
              <div className="flex gap-5">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-violet-600 flex-shrink-0 shadow-lg">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">
                    Recruiter-Friendly Summary
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    One-page summary you can quickly review before applying.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who Is This For Section */}
        <section
          className="bg-gradient-to-b from-white to-slate-50 py-16 lg:py-24"
          id="who-is-this-for"
        >
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Who Is This For?
              </h2>
              <p className="text-lg text-slate-600">
                Whether you're starting your career or making a switch, we've
                got you covered.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {targetAudience.map((audience, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-slate-200 p-8 rounded-3xl hover:border-teal-300 hover:shadow-2xl transition-all duration-300 text-center group animate-fade-in-up hover:-translate-y-1"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${
                      audience.color === "violet"
                        ? "from-violet-500 to-purple-600"
                        : audience.color === "blue"
                          ? "from-blue-500 to-cyan-600"
                          : audience.color === "teal"
                            ? "from-teal-500 to-emerald-600"
                            : "from-amber-500 to-orange-600"
                    } rounded-2xl flex items-center justify-center mb-6 mx-auto text-white shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    {audience.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{audience.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="container mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden shadow-2xl animate-fade-in-up">
            <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-black mb-8 text-center">
                Why Choose Our Resume Analyzer?
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-5">
                  {benefits.slice(0, 3).map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      {benefit.highlight ? (
                        <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0" />
                      ) : (
                        <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                          <div className="w-0.5 h-6 bg-slate-600 rotate-45"></div>
                        </div>
                      )}
                      <span
                        className={
                          benefit.highlight
                            ? "font-semibold text-lg"
                            : "text-slate-500 line-through text-lg"
                        }
                      >
                        {benefit.text}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="space-y-5">
                  {benefits.slice(3).map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0" />
                      <span className="font-semibold text-lg">
                        {benefit.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-slate-700 flex flex-wrap gap-8 justify-center text-base font-semibold">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-teal-400" />
                  <span>PDF, DOCX, TXT supported</span>
                </div>
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-teal-400" />
                  <span>Files not stored permanently</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-teal-400" />
                  <span>Processing in under 30 seconds</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-100 border-t border-slate-200 py-12">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="text-xl font-extrabold tracking-tight">
                  Resume<span className="text-violet-600">AI</span>
                </span>
              </div>
              <p className="text-sm text-slate-500">
                © 2026 ResumeAI. All rights reserved.
              </p>
              <div className="flex gap-8 text-sm font-medium text-slate-500">
                <a href="#" className="hover:text-violet-600 transition-colors">
                  Privacy
                </a>
                <a href="#" className="hover:text-violet-600 transition-colors">
                  Terms
                </a>
                <a href="#" className="hover:text-violet-600 transition-colors">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <style>{`
        /* Animations */
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideDown {
          from { 
            opacity: 0;
            transform: translateY(-20px);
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
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        .animate-fade-in-delay {
          animation: fadeIn 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }
        
        .animate-slide-down {
          animation: slideDown 0.6s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slideUp 0.6s ease-out forwards;
        }
        
        .animate-slide-up-delay {
          animation: slideUp 0.6s ease-out 0.3s forwards;
          opacity: 0;
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        /* Cross-browser gradient text fix */
        .bg-clip-text {
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        /* Chrome font smoothing */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        /* Backdrop blur fallback for older Chrome */
        @supports not (backdrop-filter: blur(20px)) {
          header {
            background-color: rgba(255, 255, 255, 0.95) !important;
          }
        }
        
        /* Fix gradient rendering in Chrome */
        .bg-gradient-to-r,
        .bg-gradient-to-br,
        .bg-gradient-to-b,
        .bg-gradient-to-tr {
          background-size: 100% 100%;
        }
        
        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export { HomePage };
