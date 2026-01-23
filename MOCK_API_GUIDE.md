# Mock API System

The application now includes a complete mock API system for testing without a backend.

## 🎯 Quick Start

### Enable/Disable Mock Mode

Edit `src/config/api.config.ts`:

\`\`\`typescript
// Set to true for mock data, false for real API
export const USE_MOCK_API = true;
\`\`\`

### Test Credentials

When mock mode is enabled, use these credentials to login:

- **Email:** `student@example.com`
- **Password:** `password`

## 📁 Structure

\`\`\`
src/
├── config/
│ └── api.config.ts # Toggle mock mode
├── mocks/
│ ├── authMock.ts # Mock user & auth data
│ ├── resumeMock.ts # Mock resume data
│ ├── jobMock.ts # Mock job descriptions
│ ├── analysisMock.ts # Mock analysis results
│ └── index.ts # Barrel export + delay utility
└── services/
├── authService.ts # Auth with mock support
├── analysisService.ts # Analysis with mock support
├── resumeService.ts # Resume with mock support
└── jobService.ts # Job with mock support
\`\`\`

## 🧪 Testing Features

### 1. Authentication Flow

- **Login:** Use `student@example.com` / `password`
- **Register:** Any email/password creates a new mock user
- **Logout:** Works instantly

### 2. Dashboard

- View all available actions
- Navigate between pages

### 3. Analysis Page

View complete resume analysis with:

- **Student View:**
  - 78% match score
  - 8 matched skills
  - 3 missing skills
  - 6 improvement suggestions
  - Skills breakdown radar chart

- **Recruiter (ATS) View:**
  - 76% relevance score
  - 72% keyword coverage
  - "Recommended" decision
  - Section-wise evaluation with charts
  - Keyword matching visualization

### 4. Mock Data Details

**Resume:**

- Name: John Doe
- Skills: JavaScript, TypeScript, React, Node.js, Python, etc.
- Experience: 6+ years
- Education: B.S. Computer Science

**Job:**

- Position: Senior Full Stack Developer
- Company: TechCorp Inc.
- Required Skills: JavaScript, TypeScript, React, Node.js, AWS, etc.

## ⚡ API Response Times

Realistic delays simulate real API calls:

- Login/Register: 800ms
- Analysis: 1000ms
- Upload: 1200ms
- Create: 1000ms
- Delete: 500ms
- Get: 300-800ms

## 🔄 Switching to Real API

When backend is ready:

1. Set `USE_MOCK_API = false` in `src/config/api.config.ts`
2. Update `VITE_API_BASE_URL` in `.env`
3. All services automatically use real API

No code changes needed in components or pages!

## 💡 Benefits

- ✅ Test UI without backend
- ✅ Develop frontend independently
- ✅ Demo to stakeholders
- ✅ Realistic loading states
- ✅ Error handling testing
- ✅ Fast development cycle
- ✅ Easy to switch to real API

## 🎨 Visual Indicators

When mock mode is active, pages display a yellow banner:

> **Mock Mode Active:** Using sample data for testing.
> Login with `student@example.com` / `password`

## 📝 Adding New Mock Data

Edit mock files in `src/mocks/`:

\`\`\`typescript
// Example: Add more analysis results
export const mockAnalyses: AnalysisResult[] = [
mockAnalysis,
{
...mockAnalysis,
id: 'analysis-2',
studentView: { ... }
}
];
\`\`\`

## 🚀 Pages Ready to Test

All pages are now functional with mock data:

- ✅ Home Page
- ✅ Login Page (use credentials above)
- ✅ Register Page
- ✅ Dashboard Page
- ✅ Analysis Page (Student & Recruiter views)
- ⏳ Upload Resume Page (UI placeholder)
- ⏳ Add Job Page (UI placeholder)

Start the dev server and explore all features!
