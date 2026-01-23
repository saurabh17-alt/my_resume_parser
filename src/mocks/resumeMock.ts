import type { Resume } from "../types";

export const mockResume: Resume = {
  id: "resume-456",
  fileName: "john_doe_resume.pdf",
  uploadedAt: "2024-01-20T14:30:00Z",
  parsedData: {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Python",
      "SQL",
      "Git",
      "REST APIs",
      "Docker",
      "AWS",
    ],
    experience: [
      "Senior Software Engineer at Tech Corp (2022-Present)",
      "Full Stack Developer at StartupXYZ (2020-2022)",
      "Junior Developer at WebSolutions (2018-2020)",
    ],
    education: [
      "B.S. Computer Science - State University (2014-2018)",
      "AWS Certified Solutions Architect",
    ],
  },
};

export const mockResumes: Resume[] = [mockResume];
