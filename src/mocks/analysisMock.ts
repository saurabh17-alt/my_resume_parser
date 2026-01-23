import type { AnalysisResult } from "../types";

export const mockAnalysis: AnalysisResult = {
  id: "analysis-999",
  resumeId: "resume-456",
  jobId: "job-789",
  createdAt: "2024-01-23T16:45:00Z",
  studentView: {
    matchScore: 78,
    matchedSkills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "AWS",
      "Docker",
      "REST APIs",
      "Git",
    ],
    missingSkills: ["MongoDB", "GraphQL", "CI/CD"],
    improvementSuggestions: [
      "Add MongoDB experience to your resume - this is a key requirement for the role",
      "Include specific examples of REST API development projects",
      "Highlight your AWS certifications more prominently",
      "Add quantifiable achievements (e.g., 'Improved application performance by 40%')",
      "Consider gaining GraphQL experience through personal projects or online courses",
      "Showcase your leadership skills and experience mentoring junior developers",
    ],
    skillsBreakdown: [
      {
        category: "Frontend",
        matched: 8,
        total: 10,
      },
      {
        category: "Backend",
        matched: 7,
        total: 10,
      },
      {
        category: "DevOps",
        matched: 6,
        total: 10,
      },
      {
        category: "Database",
        matched: 5,
        total: 10,
      },
      {
        category: "Cloud",
        matched: 7,
        total: 10,
      },
    ],
  },
  recruiterView: {
    relevanceScore: 76,
    keywordCoverage: 72,
    shortlistingDecision: "Recommended",
    atsExplanation: `This candidate demonstrates strong technical skills and relevant experience for the Senior Full Stack Developer position. The resume shows 6+ years of progressive experience with our core technologies (React, TypeScript, Node.js). However, some key requirements like MongoDB and GraphQL are not explicitly mentioned. Overall, this is a strong candidate who meets most requirements and shows potential for growth.`,
    sectionEvaluation: [
      {
        section: "Technical Skills",
        score: 82,
        feedback:
          "Strong match with required technologies. Has 8 out of 10 required skills explicitly listed.",
      },
      {
        section: "Experience",
        score: 88,
        feedback:
          "Excellent experience level with 6+ years in relevant roles. Progressive career growth is evident.",
      },
      {
        section: "Education",
        score: 75,
        feedback:
          "Relevant CS degree and AWS certification. Additional certifications would strengthen profile.",
      },
      {
        section: "Project Relevance",
        score: 70,
        feedback:
          "Experience aligns well with job requirements, but specific project examples could be more detailed.",
      },
      {
        section: "Keywords Match",
        score: 65,
        feedback:
          "Good keyword coverage but missing some important terms like 'GraphQL', 'MongoDB', and 'CI/CD'.",
      },
    ],
    keywordMatches: [
      { keyword: "JavaScript", found: true },
      { keyword: "TypeScript", found: true },
      { keyword: "React", found: true },
      { keyword: "Node.js", found: true },
      { keyword: "AWS", found: true },
      { keyword: "Docker", found: true },
      { keyword: "MongoDB", found: false },
      { keyword: "REST APIs", found: true },
      { keyword: "GraphQL", found: false },
      { keyword: "CI/CD", found: false },
      { keyword: "Full Stack", found: true },
      { keyword: "Agile", found: false },
      { keyword: "Team Leadership", found: false },
      { keyword: "Problem Solving", found: false },
      { keyword: "Cloud Services", found: true },
    ],
  },
};

export const mockAnalyses: AnalysisResult[] = [mockAnalysis];
