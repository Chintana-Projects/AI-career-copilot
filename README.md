# CareerPilot AI 🚀
### AI-Powered Resume Analysis & Interview Preparation Platform

CareerPilot AI is an AI-powered career assistance platform that helps students and job seekers evaluate their resumes against target job descriptions, identify skill gaps, improve their career profiles, and prepare for technical interviews.

The platform combines **Google Gemini AI** with application-side analysis logic to provide evidence-based resume insights, personalized recommendations, interview practice questions, and a structured interview readiness planner.

---

## 🌐 Live Application

**[Launch CareerPilot AI](https://ai-career-copilot-two-theta.vercel.app/)**

---

## ✨ Features

### 1. AI-Powered Resume Analysis
- Upload a resume in PDF format.
- Extract resume text using PDF.js.
- Enter a target job description.
- Analyze the alignment between the resume and the job requirements.
- Generate an AI-powered assessment using Google Gemini.

### 2. Intelligence Report
Get a structured report containing:

- **ATS Compatibility Estimate:** An application-defined compatibility indicator based on requirement evidence and resume completeness.
- **Matched Skills:** Skills supported by evidence in the resume.
- **Skill Gaps:** Important job requirements that are missing or insufficiently demonstrated.
- **Missing Keywords:** Relevant terms from the job description that need attention.
- **Strengths:** Resume-backed strengths.
- **Improvement Suggestions:** Practical recommendations for improving the resume and career preparation.
- **Resume Bullet Examples:** Honest, editable examples that do not fabricate achievements or experience.

### 3. Skill-Gap Intelligence
- Compare job requirements with resume evidence.
- Identify matched, partially matched, and missing requirements.
- Assign high, medium, or low priority to skill gaps.
- Provide actionable suggestions for improving each gap.
- Display requirement coverage to make preparation priorities clearer.

### 4. Interview Preparation Studio

Generate a focused set of **15 interview practice questions**:

| Category | Questions |
|---|---:|
| Technical Questions | 5 |
| Resume Project Questions | 5 |
| HR & Behavioral Questions | 5 |
| **Total** | **15** |

The practice set is designed around the target role and the projects included in the candidate's resume.

It also provides preparation guidance and response structures to help candidates formulate their answers.

### 5. Interview Readiness Planner
Build a personalized study roadmap before an upcoming interview.

- Choose a preparation goal.
- Select from 25 interview preparation concepts.
- Select the interview date.
- Configure study days and available preparation time.
- Generate a day-wise learning plan.
- Track completed tasks through interactive checkboxes.
- Monitor overall preparation progress.

The planner schedules study sessions to finish by the day before the interview, while respecting selected rest days.

### 6. Analysis History
- Revisit previously generated reports.
- Maintain browser-based analysis history.
- Access saved results from the same browser.
- Clear stored history when required.

Original resume files and job descriptions are not saved in the analysis history.

### 7. Additional Features
- Downloadable analysis reports.
- Light and dark theme support.
- Responsive user interface.
- Prompt version and model information in analysis reports.
- Input validation and error handling.

---

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML5 |
| Styling | CSS3 |
| Client-side Logic | JavaScript |
| PDF Text Extraction | PDF.js |
| AI Integration | Google Gemini API |
| AI SDK | `@google/genai` |
| Backend | Node.js Serverless Function |
| API | Vercel Serverless Functions |
| Structured AI Output | JSON Response Schema |
| Browser Storage | LocalStorage |
| Deployment | Vercel |
| Version Control | Git & GitHub |

---

## 🧠 AI & Prompt Engineering

CareerPilot AI uses a structured prompting approach to improve the consistency and reliability of resume analysis.

### Prompt Engineering Architecture

The backend incorporates:

1. **Role Definition:** Establishes the AI as an expert career analyst.
2. **Task Instructions:** Defines how the resume should be compared with the job description.
3. **Evidence-Based Rules:** Requires recommendations to be grounded in the supplied resume.
4. **Few-Shot Prompting:** Uses two sample demonstrations to guide the expected analysis quality.
5. **Structured Output:** Uses Gemini's JSON response schema to enforce a defined response structure.
6. **Prompt Versioning:** Tracks the active prompt version for evaluation and refinement.
7. **Response Validation:** Parses, normalizes, and validates the generated response before returning it to the frontend.

### AI Model Configuration

| Configuration | Model |
|---|---|
| Primary Model | Gemini 3.5 Flash Lite |
| Fallback Model | Gemini 3.5 Flash |
| Prompt Version | 1.2.0 |
| Output Format | Structured JSON |

The application also includes retry handling for temporary API failures and a fallback model path for eligible errors.

### Hybrid Analysis Approach

CareerPilot AI combines AI-generated insights with deterministic application logic.

- **Gemini AI:** Generates the assessment summary, strengths, improvement suggestions, matched-skill evidence, and skill-gap recommendations.
- **Application Logic:** Handles requirement comparison, compatibility calculations, skill coverage, interview preparation workflows, and study-plan progress.

This hybrid approach separates generative analysis from calculations and interactive application features.

---

## 🏗️ System Architecture

The following diagram illustrates how the frontend, backend, and Gemini API work together.

```mermaid
flowchart TD
    A["User"] --> B["CareerPilot AI Frontend"]
    B --> C["Resume PDF Upload"]
    C --> D["PDF.js Text Extraction"]
    D --> E["Job Description Input"]
    E --> F["POST /api/analyze"]
    F --> G["Vercel Serverless Backend"]
    G --> H["Input Validation"]
    H --> I["Prompt Engineering"]
    I --> J["Google Gemini API"]
    J --> K["Structured JSON Response"]
    K --> L["Response Validation and Normalization"]
    L --> M["Frontend Intelligence Report"]
    M --> N["Interview Studio"]
    M --> O["Interview Readiness Planner"]
    M --> P["Analysis History"]
```

---

## 🔄 Resume Analysis Workflow

```mermaid
sequenceDiagram
    actor User
    participant UI as CareerPilot Frontend
    participant API as Vercel Backend
    participant AI as Gemini API

    User->>UI: Upload resume and enter job description
    UI->>UI: Extract PDF text using PDF.js
    UI->>API: POST /api/analyze
    API->>API: Validate input
    API->>API: Construct system prompt and few-shot examples
    API->>AI: Generate structured analysis
    AI-->>API: Return JSON response
    API->>API: Validate and normalize response
    API-->>UI: Return analysis results
    UI-->>User: Display intelligence report
```

---

## 📁 Project Structure

```text
AI-career-copilot/
│
├── api/
│   └── analyze.js
│
├── index.html
│
├── package.json
├── package-lock.json
│
├── .gitignore
├── .env                  # Local API key (not committed)
│
└── README.md
```

---


## 🔐 Security & Data Handling

- The Gemini API key is stored as a server-side environment variable.
- API credentials are not embedded in the frontend.
- Resume and job description inputs are validated before processing.
- Generated evidence text is sanitized to reduce exposure of personal contact information.
- The backend limits input length and validates the AI response before returning it.
- Original resume files and job descriptions are not stored in the browser's analysis history.
- The `.gitignore` file excludes environment files and local development dependencies.

**Never publish API keys, passwords, or private credentials in the GitHub repository.**

---

## 🚀 Deployment

CareerPilot AI is deployed using **Vercel** and connected to its GitHub repository.

### Deployment Workflow

```mermaid
flowchart TD
    A["Local Code Changes"] --> B["Git Add and Commit"]
    B --> C["Push to GitHub"]
    C --> D["GitHub Main Branch"]
    D --> E["Vercel Deployment"]
    E --> F{"Build Successful?"}
    F -->|Yes| G["Production Deployment Ready"]
    F -->|No| H["Inspect Build Logs"]
    G --> I["Live CareerPilot AI"]
```

### Environment Variable Configuration

Configure the following variable in Vercel Project Settings:

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Authenticates backend requests to Google Gemini |

Add it to the required deployment environments and redeploy after changing environment variables.

When the GitHub integration is connected, pushing updates to the configured production branch triggers a new deployment.

---

## 🎯 Project Objectives

CareerPilot AI aims to:

- Help students understand how their resumes align with job requirements.
- Identify technical skill gaps before applying for jobs.
- Encourage evidence-based and honest resume improvements.
- Support structured technical and behavioral interview preparation.
- Help candidates plan their preparation time effectively.
- Make AI-powered career guidance more accessible to students and fresh graduates.

---

## ⚠️ Disclaimer

CareerPilot AI is an educational career-support tool. Its compatibility score is an application-defined estimate, not an official ATS result or a guarantee of selection. AI-generated recommendations should be reviewed by the candidate and should not be used to claim skills, experience, or achievements that they cannot demonstrate.

---

## 👩‍💻 Author

**Chintana B**

AIML Engineering Student

GitHub: [Chintana-Projects](https://github.com/Chintana-Projects)

---
