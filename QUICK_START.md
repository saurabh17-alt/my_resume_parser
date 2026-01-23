# 🚀 Quick Start Guide

## Prerequisites

Make sure you have installed all dependencies:

\`\`\`bash
npm install
\`\`\`

Required packages:

- react-router-dom
- axios
- react-hook-form
- zod
- react-hot-toast
- recharts

## Running the Application

1. **Start the development server:**

\`\`\`bash
npm run dev
\`\`\`

2. **Access the application:**

Open your browser and navigate to `http://localhost:5173` (or the port shown in terminal)

## Mock Mode (Default)

The app runs in **Mock Mode** by default, meaning no backend is required!

### Test the Application:

1. **Home Page** - Click "Get Started"

2. **Login** with mock credentials:
   - Email: `student@example.com`
   - Password: `password`

3. **Dashboard** - You'll see three options:
   - Upload Resume (placeholder)
   - Add Job (placeholder)
   - View Analysis ← **Click here!**

4. **Analysis Page** - See the complete demo:
   - Switch between **Student View** and **Recruiter (ATS) View** tabs
   - View charts, scores, skills breakdown, and recommendations

## Pages Available

| Page          | Route            | Status                          |
| ------------- | ---------------- | ------------------------------- |
| Home          | `/`              | ✅ Ready                        |
| Login         | `/login`         | ✅ Ready (use mock credentials) |
| Register      | `/register`      | ✅ Ready                        |
| Dashboard     | `/dashboard`     | ✅ Ready (protected)            |
| Analysis      | `/analysis`      | ✅ Ready (protected)            |
| Upload Resume | `/upload-resume` | ⏳ Placeholder                  |
| Add Job       | `/add-job`       | ⏳ Placeholder                  |

## Features to Test

### ✅ Authentication

- Login with mock credentials
- Register new user (any email/password works in mock mode)
- Auto-redirect to dashboard after login
- Protected routes (try accessing `/dashboard` before login)

### ✅ Analysis Page - Student View

- Overall match score: 78%
- Skills breakdown radar chart
- Matched skills (8 items)
- Missing skills (3 items)
- Improvement suggestions (6 items)

### ✅ Analysis Page - Recruiter View

- Relevance score: 76%
- Keyword coverage: 72%
- Shortlisting decision: "Recommended"
- Section evaluation bar chart
- Keyword analysis grid
- Detailed feedback for each section

## Switching to Real API

When your backend is ready:

1. Edit `src/config/api.config.ts`:
   \`\`\`typescript
   export const USE_MOCK_API = false;
   \`\`\`

2. Create `.env` file with your API URL:
   \`\`\`
   VITE_API_BASE_URL=http://your-backend-url/api
   \`\`\`

## Project Structure

\`\`\`
src/
├── pages/ # All page components
├── components/ # Reusable components
├── features/ # Feature-specific components
│ └── parser/ # Student & Recruiter views
├── hooks/ # Custom React Query hooks
├── services/ # API service layer
├── store/ # Zustand auth store
├── types/ # TypeScript types
├── mocks/ # Mock data
├── config/ # Configuration files
└── lib/ # Axios & React Query setup
\`\`\`

## Troubleshooting

### Port already in use?

Change port in `vite.config.ts` or kill the process using port 5173.

### Can't login?

Make sure you're using:

- Email: `student@example.com`
- Password: `password`

### Page not found?

Check that mock mode is enabled in `src/config/api.config.ts`.

### Charts not showing?

Verify `recharts` is installed: `npm install recharts`

## Next Steps

1. Test all pages and flows
2. Customize mock data in `src/mocks/`
3. Build upload and job pages
4. Connect to real backend when ready

Need help? Check `MOCK_API_GUIDE.md` for detailed documentation.
