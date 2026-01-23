import type { JobDescription } from "../types";

export const mockJob: JobDescription = {
  id: "job-789",
  title: "Senior Full Stack Developer",
  company: "TechCorp Inc.",
  description: `We are seeking a Senior Full Stack Developer to join our engineering team. 
  
Key Responsibilities:
- Design and develop scalable web applications
- Work with React, TypeScript, and Node.js
- Collaborate with cross-functional teams
- Mentor junior developers
- Write clean, maintainable code

Requirements:
- 5+ years of experience in full-stack development
- Strong proficiency in JavaScript/TypeScript
- Experience with React, Node.js, and modern frameworks
- Knowledge of cloud services (AWS/Azure)
- Excellent problem-solving skills
- Strong communication and teamwork abilities`,
  requiredSkills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "AWS",
    "Docker",
    "MongoDB",
    "REST APIs",
    "GraphQL",
    "CI/CD",
  ],
  createdAt: "2024-01-18T09:00:00Z",
};

export const mockJobs: JobDescription[] = [mockJob];
