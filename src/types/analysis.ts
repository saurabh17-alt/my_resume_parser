export interface Resume {
  id: string;
  fileName: string;
  uploadedAt: string;
  parsedData: {
    name?: string;
    email?: string;
    phone?: string;
    skills: string[];
    experience: string[];
    education: string[];
  };
}

export interface JobDescription {
  id: string;
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
  createdAt: string;
}

export interface StudentView {
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  improvementSuggestions: string[];
  skillsBreakdown: {
    category: string;
    matched: number;
    total: number;
  }[];
}

export interface RecruiterView {
  relevanceScore: number;
  keywordCoverage: number;
  sectionEvaluation: {
    section: string;
    score: number;
    feedback: string;
  }[];
  shortlistingDecision: "Recommended" | "Maybe" | "Not Recommended";
  atsExplanation: string;
  keywordMatches: {
    keyword: string;
    found: boolean;
  }[];
}

export interface AnalysisResult {
  id: string;
  resumeId: string;
  jobId: string;
  studentView: StudentView;
  recruiterView: RecruiterView;
  createdAt: string;
}

export interface AnalysisRequest {
  resumeId: string;
  jobId: string;
}
