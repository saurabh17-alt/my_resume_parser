# API Architecture

This project follows a clean, production-ready API architecture with centralized service layer and custom React hooks.

## Structure

```
src/
├── services/          # API service layer
│   ├── authService.ts        # Authentication endpoints
│   ├── analysisService.ts    # Resume analysis endpoints
│   ├── resumeService.ts      # Resume management endpoints
│   ├── jobService.ts         # Job description endpoints
│   └── index.ts              # Barrel export
├── hooks/             # Custom React Query hooks
│   ├── useAuth.ts            # Authentication hooks
│   ├── useAnalysis.ts        # Analysis hooks
│   ├── useResume.ts          # Resume hooks
│   ├── useJob.ts             # Job hooks
│   └── index.ts              # Barrel export
└── lib/
    └── axios.ts              # Axios instance with interceptors
```

## Service Layer (src/services/)

Centralized API calls with typed interfaces. Each service exports methods for API endpoints.

### Example Usage:

\`\`\`typescript
import { analysisService } from '../services';

// Get latest analysis
const analysis = await analysisService.getLatestAnalysis();

// Create new analysis
const newAnalysis = await analysisService.createAnalysis({
resumeId: '123',
jobId: '456'
});
\`\`\`

## Custom Hooks (src/hooks/)

React Query hooks that wrap service calls with proper state management, caching, and mutations.

### Example Usage:

\`\`\`typescript
import { useLatestAnalysis, useLogin } from '../hooks';

// In component
const { data, isLoading, error } = useLatestAnalysis();
const { mutate: login, isPending } = useLogin();
\`\`\`

## Benefits

1. **Centralized API Logic**: All endpoints in one place
2. **Type Safety**: Full TypeScript support
3. **Reusability**: Import hooks anywhere
4. **Auto-caching**: React Query handles caching
5. **Error Handling**: Consistent error messages with toast
6. **Loading States**: Built-in loading/pending states
7. **Easy Testing**: Services can be mocked easily
8. **Maintainability**: Change endpoint once, updates everywhere

## Available Services

### authService

- \`login(credentials)\`
- \`register(userData)\`
- \`logout()\`
- \`refreshToken()\`
- \`getCurrentUser()\`

### analysisService

- \`getLatestAnalysis()\`
- \`getAnalysisById(id)\`
- \`createAnalysis(data)\`
- \`getAllAnalyses()\`
- \`deleteAnalysis(id)\`

### resumeService

- \`uploadResume(file)\`
- \`getResumes()\`
- \`getResumeById(id)\`
- \`getLatestResume()\`
- \`deleteResume(id)\`

### jobService

- \`createJob(data)\`
- \`getJobs()\`
- \`getJobById(id)\`
- \`getLatestJob()\`
- \`updateJob(id, data)\`
- \`deleteJob(id)\`

## Available Hooks

### Auth Hooks

- \`useLogin()\` - Login mutation
- \`useRegister()\` - Register mutation
- \`useLogout()\` - Logout mutation

### Analysis Hooks

- \`useLatestAnalysis()\` - Get latest analysis
- \`useAnalysisById(id)\` - Get analysis by ID
- \`useAllAnalyses()\` - Get all analyses
- \`useCreateAnalysis()\` - Create analysis mutation
- \`useDeleteAnalysis()\` - Delete analysis mutation

### Resume Hooks

- \`useResumes()\` - Get all resumes
- \`useLatestResume()\` - Get latest resume
- \`useResumeById(id)\` - Get resume by ID
- \`useUploadResume()\` - Upload resume mutation
- \`useDeleteResume()\` - Delete resume mutation

### Job Hooks

- \`useJobs()\` - Get all jobs
- \`useLatestJob()\` - Get latest job
- \`useJobById(id)\` - Get job by ID
- \`useCreateJob()\` - Create job mutation
- \`useUpdateJob()\` - Update job mutation
- \`useDeleteJob()\` - Delete job mutation
