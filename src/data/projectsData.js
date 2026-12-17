
const P = process.env.PUBLIC_URL;

export const CATEGORIES = {
  industry: { label: 'Industry Project', icon: 'briefcase' },
  thesis: { label: 'Thesis', icon: 'book' },
  personal: { label: 'Personal Project', icon: 'code' },
};

export const projectsData = [
  /* ------------------------------------------------------------------ INDUSTRY */
  {
    id: 1,
    slug: 'playsmart',
    category: 'industry',
    title: 'PlaySmart',
    subtitle: 'Esports Coaching Analytics Platform',
    tagline:
      'Multimodal coaching intelligence for a professional esports team: computer vision, biometric sensors and live dashboards.',
    period: 'Feb 2026 – Jun 2026',
    role: 'Data Scientist',
    client: 'Breda Guardians Esports',
    context: 'Industry project, Breda University of Applied Sciences',
    team: 'Team project',
    tech: [
      'Python', 'FastAPI', 'React', 'TypeScript', 'Electron', 'SQLite', 'YOLOv11', 'PyTorch', 'CUDA',
      'ONNX', 'Whisper', 'Bleak (BLE)', 'Pandas', 'Poetry',
    ],
    images: [
      `${P}/playsmart.png`,
      `${P}/playometer1.png`,
      `${P}/playometer8.png`,
      `${P}/playometer9.png`,
      `${P}/playometer10.png`,
      `${P}/playometer11.png`,
    ],
    highlights: [
      { value: '2-3 h → 42 min', label: 'Reaction-time analysis per session' },
      { value: '100+ → 1', label: 'Frontend HTTP calls replaced by one query' },
      { value: '3', label: 'Awards at the BUas showcase' },
    ],
    overview:
      "PlaySmart is the second-semester continuation of B.G.E.T. (Breda Guardians Esports Tool), a multimodal esports coaching analytics platform built at Breda University of Applied Sciences with the Breda Guardians esports organisation. Most of the platform itself, including the data pipelines, integrations and dashboards, was built in B.G.E.T., so the full story and the screenshots are in that case study. This page covers what PlaySmart added and improved on top of it: the computer-vision reaction-time pipeline, a faster analytics backend and the wearable sensor integration. Together the platform captures and correlates several player data streams (gameplay video, physiological signals from wearable rings, eye-tracking, facial emotion recognition and keyboard/mouse telemetry) and surfaces them in coach and player dashboards, giving coaches both performance metrics and insight into a player's cognitive and emotional state during critical moments. It supports Valorant and League of Legends.",
    contributions: [
      {
        title: 'Computer-vision reaction-time pipeline',
        detail:
          'Built a GPU-accelerated YOLOv11 pipeline (CUDA / PyTorch) with batched frame inference and ONNX export, and added Grad-CAM explainability so coaches can see why the model made a call. Reaction-time analysis dropped from 2-3 hours to about 42 minutes per session.',
        keywords: ['YOLOv11', 'PyTorch', 'CUDA', 'ONNX', 'Batch inference', 'Grad-CAM', 'Explainable AI'],
      },
      {
        title: 'Analytics backend',
        detail:
          'Designed the FastAPI backend with server-side pandas analytics and response caching. This replaced 100+ batched frontend HTTP calls with a single-query computation.',
        keywords: ['FastAPI', 'Pandas', 'Caching', 'API design', 'Performance optimisation'],
      },
      {
        title: 'Wearable sensor integration',
        detail:
          'Integrated Nuanic BLE rings for real-time electrodermal activity (EDA) data through Bleak. Traced a MAC address rotation bug in the Windows BLE stack that was silently corrupting data, and fixed it with device-object-based connections.',
        keywords: ['Bluetooth LE', 'Bleak', 'EDA / biometrics', 'Debugging', 'Root-cause analysis'],
      },
      {
        title: 'End-to-end ownership with the coaching staff',
        detail:
          'Embedded with the coaching team to understand their operational problems, then shipped software they use daily, from the first conversation through to handoff with documentation for incoming teams.',
        keywords: ['Stakeholder collaboration', 'Requirements gathering', 'Production delivery', 'Documentation'],
      },
    ],
    features: [
      'YOLOv11 reaction-time detection with GPU batch inference',
      'Nuanic BLE wearable ring integration for real-time EDA data',
      'Audio transcription pipeline using OpenAI Whisper with ffmpeg chunking and overlap',
      'IGN mapping system (per-PC JSON files merged server-side) to identify players across machines',
      'Error Patterns dashboard surfacing recurring mistakes per player',
      'Video Feedback Review with emotion overlays, reaction-time markers and an interactive timeline',
      'Match Feedback dashboard combining gaze, input telemetry, emotion and performance data',
      'Role-based dashboards for coaches and players',
      'Hive SFTP integration for Valorant and League of Legends session data',
      'Tobii eye-tracker integration for gaze and attention heatmaps',
      'JWT authentication with secure session management',
      'Sphinx documentation, setup guide and full code handoff',
    ],
    techDetails:
      'FastAPI backend (Python, Poetry) with a React/TypeScript frontend packaged as an Electron desktop app. YOLOv11 models run on an RTX 3070 GPU server with ONNX export and batched frame inference. BLE communication with Nuanic rings uses the Bleak library with device-object-based connection to bypass Resolvable Private Address rotation on Windows. Session recordings are chunked with ffmpeg before overlap-aware Whisper transcription. Data from multiple PCs is merged server-side via paramiko SFTP. The backend serves pandas-powered analytics with caching to avoid repeated computation.',
    outcomes: [
      'Best Business Value, Most Innovative Project and Best Project Overall (runner-up) at the BUas end-of-semester showcase',
      'Deployed to production and used daily by the coaching team',
    ],
    links: {
      linkedin:
        'https://www.linkedin.com/posts/rachitrevalia_datascience-artificialintelligence-esportsanalytics-share-7479804214815129603-VnBH/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEQK2x8BiZl14_lj5TqZPOllGkeYYDSYorw',
      research: 'https://research-website-sigma.vercel.app/',
    },
    note:
      "This was developed for real clients and stakeholders. The repository lives on the university's private GitLab and is not public, but the research website explains the project in more depth.",
  },
  {
    id: 2,
    slug: 'bget',
    category: 'industry',
    title: 'B.G.E.T.',
    subtitle: 'Breda Guardians Esports Tool',
    tagline:
      'The data-engineering foundation of PlaySmart: ETL pipelines, API and sensor integration, and a production desktop app in one semester.',
    period: 'Sep 2025 – Jan 2026',
    role: 'Data Engineer',
    client: 'Breda Guardians Esports',
    context: 'Industry project (18-week capstone), Breda University of Applied Sciences',
    team: 'Team project',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Electron', 'Poetry', 'YOLO', 'SSH / SFTP', 'Linux'],
    images: [
      `${P}/playometer1.png`,
      `${P}/playometer2.png`,
      `${P}/playometer3.png`,
      `${P}/playometer4.png`,
      `${P}/playometer5.png`,
      `${P}/playometer6.png`,
      `${P}/playometer7.png`,
    ],
    highlights: [
      { value: '1 semester', label: 'Greenfield idea to production' },
      { value: '1000s', label: 'Gameplay and biometric events processed' },
      { value: '3', label: 'Data sources integrated (Riot, Henrik, Tobii)' },
    ],
    overview:
      'The original 18-week capstone built with the Breda Guardians esports team. As Data Engineer I designed and built the core data pipelines, application architecture and integration layer that became the foundation of PlaySmart in semester two. The platform brings game telemetry, physiological data and AI-powered performance metrics together so coaches can review matches faster and plan training with more information.',
    contributions: [
      {
        title: 'ETL pipelines on a greenfield project',
        detail:
          'Owned the project end to end: designed ETL pipelines processing thousands of gameplay and biometric events into PostgreSQL analytics workflows.',
        keywords: ['ETL', 'PostgreSQL', 'Data modelling', 'Pipeline design'],
      },
      {
        title: 'Multi-source data integration',
        detail:
          "Integrated the Riot Games API, Henrik's Valorant API and Tobii eye-tracker data, with rate limiting for external API calls.",
        keywords: ['REST APIs', 'Riot Games API', 'Tobii eye tracker', 'Rate limiting'],
      },
      {
        title: 'Matching engine for heterogeneous data',
        detail:
          'Built a timestamp-matching engine to align sources with different sampling rates and no shared timestamp anchor, plus validation logic that catches data-quality issues early.',
        keywords: ['Data alignment', 'Time-series', 'Data validation', 'Data quality'],
      },
      {
        title: 'Desktop app and production deployment',
        detail:
          'Shipped a React/TypeScript Electron desktop application and deployed the stack to a Linux server over SSH/SFTP, all within a single semester, iterating on feedback from coaching staff.',
        keywords: ['React', 'TypeScript', 'Electron', 'Linux', 'SSH / SFTP', 'Deployment'],
      },
    ],
    features: [
      'Biometric integration with Tobii eye tracker for gaze analysis',
      'Role-based dashboards for coaches and players',
      'Match performance tracking with statistics and timeline visualisation',
      'Champion / agent matchup analysis with historical metrics',
      'Timestamp-based correlation of local recordings with online match events',
      'JWT authentication with secure sessions',
      'Machine-learning models for reaction-time analysis and map-awareness detection',
      'Automated video annotation producing metrics CSV reports',
      'Production deployment on the BUas Hive server',
    ],
    techDetails:
      'FastAPI backend with Poetry and PostgreSQL, React + TypeScript frontend packaged with Electron. Data pipelines process biometric CSV data, eye-tracking streams and gameplay statistics; synchronisation uses timestamp-matching algorithms across sources. Custom-trained YOLO models run on a separate AI server for reaction-time and map-awareness analysis. Deployment and file management use SSH/SFTP.',
    outcomes: [
      'Became the foundation for PlaySmart in the second semester',
      'Deployed to production on a Linux server within one semester',
    ],
    links: {
      linkedin:
        'https://www.linkedin.com/posts/rachitrevalia_datascience-artificialintelligence-esportsanalytics-activity-7420833636448366592-6jz2?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEQK2x8BiZl14_lj5TqZPOllGkeYYDSYorw',
      research: 'https://research-website-sigma.vercel.app/',
    },
    note:
      "This was developed for real clients and stakeholders. The repository lives on the university's private GitLab and is not public, but the research website explains the project in more depth.",
  },

  /* -------------------------------------------------------------------- THESIS */
  {
  id: 3,
  slug: 'thesis',
  category: 'thesis',
  title: 'Coaching Feedback Tools in Esports',
  subtitle: 'A Comparative Evaluation of Efficiency and Quality',
  tagline: "Bachelor's thesis comparing esports coaching feedback tools on efficiency and quality.",
  period: 'Sep 2026 – Dec 2026',
  role: 'Author',
  client: 'BUas (external commissioner)',
  context: 'B.Eng. thesis, JAMK University of Applied Sciences',
  team: 'Individual (remote)',
  tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Ollama', 'llama3.1:8b', 'Pandas', 'Pingouin', 'Node.js'],
  images: [
      `${P}/thesis1.png`,
      `${P}/thesis2.png`,
      `${P}/thesis3.png`,
      `${P}/thesis4.png`,
      `${P}/thesis5.png`,
      `${P}/thesis6.png`,
      `${P}/thesis7.png`,    
      `${P}/thesis8.png`,    
  ],
  highlights: [
    { value: '5 / 5', label: 'Final thesis grade' },
    { value: '2', label: 'Professional coach evaluation sessions' },
    { value: '31', label: 'Survey participants (Comic Con study)' },
  ],
  overview:
    'My bachelor\'s thesis at JAMK evaluates coaching feedback tools in esports, comparing them on efficiency and quality. It builds on the coaching-analytics work from my industry projects at BUas and was commissioned by Breda University of Applied Sciences. I designed and built a coach-facing web tool that combines a synchronised video timeline, biometric event markers (EDA, pupil dilation, gaze, facial emotion) and an AI feedback assistant powered by a locally hosted LLM — then evaluated it against coaches\' existing manual workflows through two professional coach sessions, a player perspective session, and a larger study at Dutch Game Week / Comic Con.',
  contributions: [
    {
      title: 'Multimodal biometric data pipeline',
      detail:
        'Built a Python pipeline that processes merged CSV session data (EDA from Nuanic rings, pupil dilation, gaze instability, facial emotion, keyboard/mouse APM) into structured JSON summaries with spike detection and multi-modal convergence identification.',
      keywords: ['Python', 'Biometric data', 'EDA', 'Eye tracking', 'Facial emotion recognition', 'Signal processing'],
    },
    {
      title: 'LLM-powered feedback assistant',
      detail:
        'Built a prompt builder that converts session summaries into structured LLM prompts with game-specific context (Valorant / League of Legends), detects coaching moments across 7 tiers, and outputs inline suggestions and a draft report. Served via FastAPI with in-memory caching; inference runs locally on-device via Ollama (llama3.1:8b, RTX 4060).',
      keywords: ['LLM', 'Ollama', 'llama3.1:8b', 'FastAPI', 'Prompt engineering', 'Local inference'],
    },
    {
      title: 'Coach-facing web tool',
      detail:
        'Built a React/TypeScript web interface with a synchronised video timeline, biometric event markers, an editable AI feedback panel and report export — themed to the BGET/PlaySmart design system.',
      keywords: ['React', 'TypeScript', 'FastAPI', 'UI design', 'Data visualisation'],
    },
    {
      title: 'Mixed-methods evaluation study',
      detail:
        'Designed and ran a within-subject comparative study: two professional coach sessions (Valorant and League of Legends), a supplementary player perspective session, and a 31-participant quantitative survey study at Dutch Game Week. Instruments included NASA-TLX, PSSUQ, UMUX-LITE, TAM2, Klepsch et al. ECL, EFLA, S-TIAS and ResQue.',
      keywords: ['Research design', 'User evaluation', 'Thematic analysis', 'Quantitative analysis', 'Survey instruments'],
    },
  ],
  features: [
    'Multimodal pipeline: EDA, pupil dilation, gaze, facial emotion and input telemetry',
    'LLM feedback assistant (llama3.1:8b via Ollama, fully local — no data leaves the machine)',
    'Synchronised video timeline with biometric event markers',
    'AI-generated inline suggestions and editable draft report',
    'Game-specific coaching context for Valorant and League of Legends',
    'Quantitative study at Dutch Game Week / Comic Con (n=31)',
    'Validated survey instrument combining 8 established scales',
  ],
  techDetails:
    'Python session summariser converts merged CSV data into structured JSON with spike detection. A prompt builder constructs game-aware LLM prompts and detects coaching moments across 7 signal tiers. FastAPI serves the pipeline with in-memory session caching. The LLM (llama3.1:8b) runs locally via Ollama on an RTX 4060 — no session data leaves the machine. The React/TypeScript frontend communicates with the FastAPI backend and renders the video timeline, event overlays and AI feedback panel. Quantitative analysis uses pandas, scipy and pingouin for reliability (Cronbach\'s alpha / Spearman-Brown) and descriptive statistics.',
  outcomes: [
    'Graded 5/5 at JAMK University of Applied Sciences',
    'Tool-assisted annotation significantly faster than coaches\' self-reported manual baseline',
    'Player awareness and reflection scores (AWREF M=5.74, α=0.83) among the strongest findings',
    'Published in Theseus open repository',
  ],
  links: {
    report: 'https://urn.fi/URN:NBN:fi:amk-2026120838743',
  },
  note: 'The coaching web tool repository is private. The published thesis is openly available via the link above.',
},

  /* ------------------------------------------------------------------ PERSONAL */
  {
    id: 4,
    slug: 'computer-use-automation',
    category: 'personal',
    title: 'Computer-Use Automation System',
    subtitle: 'Agentic web automation with deterministic replay',
    tagline:
      'An LLM agent learns to operate a real web UI once. The result is saved as a typed capability that replays with zero LLM calls.',
    period: '',
    role: 'Solo project',
    client: '',
    context: 'Originally a take-home assignment, extended into a standalone project',
    team: 'Solo',
    tech: ['Python', 'Playwright', 'Flask', 'Pydantic', 'Gemini API'],
    images: [
      `${P}/computer-use.png`,
      {
        src: `${P}/computer-use-architecture.svg`,
        caption:
          'The LLM is used once, during discovery. The result is saved as a typed capability that replays with no model in the loop.',
      },
      {
        src: `${P}/computer-use-discovery-1.png`,
        caption:
          'Discovery run 1: after signing in and searching member 12345, the agent reads the $4210.55 savings balance from a panel embedded in an iframe. No API and no test IDs, only table markup.',
      },
      {
        src: `${P}/computer-use-discovery-2.png`,
        caption:
          'Discovery run 2: a multi-step write. The agent opens a Money Market sub-account with a $500 deposit and reads the confirmation number back from the result page.',
      },
    ],
    highlights: [
      { value: '0', label: 'LLM calls during replay' },
      { value: '2', label: 'Capabilities built from live runs' },
      { value: '3', label: 'Replay outcomes: success, business outcome, hard failure' },
    ],
    overview:
      'A solo project on automating tasks in software that has no API. An LLM agent works out how to complete a task in a real browser UI by looking at the page and clicking and typing like a person. The successful run is saved as a typed, versioned capability. Later runs replay that capability deterministically with new inputs and no model in the loop, so the LLM cost is paid once per capability instead of once per run. It handles runtime problems such as missing records, denied access and expired sessions, stays inside a safety allowlist, and hands control to a human when it cannot continue.',
    contributions: [],
    features: [
      'Discovery agent: a Gemini observe, decide, act loop on top of Playwright, with a typed action schema',
      'Capability artifacts: typed inputs and outputs, parameters instead of literal values, secrets stored by reference, validated with Pydantic',
      'Deterministic replay engine with no LLM calls, using the locator strategy recorded during discovery',
      'Three-way outcomes: a missing member or locked account is a business outcome, not a crash',
      'Session-expiry recovery: re-run the login steps and retry the flow once',
      'Guardrails: host allowlist checked after every step, explicit confirmation for risky actions, label-based secret redaction',
      'Human handoff: the run pauses, a person acts in the same browser window, and the run resumes from there',
      'A deliberately hostile target app (legacy table layout, an iframe, no test IDs, short session timeout) to test against',
    ],
    techDetails:
      'Built in Python. Playwright drives the browser, and the agent perceives the page through the ARIA accessibility tree plus extracted text from embedded frames, because the tree does not cross into iframes. Elements are found in two tiers: accessible role and name first, then a table-adjacent match for form fields that have no real labels. Replay goes straight to whichever tier discovery recorded. The success checkpoint checks page content instead of the URL, because the target app shows its confirmation page without redirecting. Flask hosts the target app and the operator console, Pydantic validates the artifacts, and Gemini is the discovery model. The full design write-up is in the repository.',
    evidence: [
      {
        title: 'Discovery run 1: read a balance (6 steps)',
        code: `1. type   Username          (field found by its neighbouring label)
2. type   Password          (saved as ***REDACTED***)
3. click  "Sign In"         (button found by role and name)
4. type   Member ID = 12345
5. click  "Look Up"
6. done   savings_balance = $4210.55`,
        caption:
          'Text fields have no real labels in this app, so they are found by the table cell next to the label text. Buttons and links are found by their accessible name.',
      },
      {
        title: 'Discovery run 2: open a sub-account (10 steps)',
        code: `1-5. sign in and look up member 12345      (as above)
6.   click   "Open New Sub-Account"
7.   select  Account Type = Money Market Account
8.   type    Initial Deposit = 500
9.   click   "Continue"
10.  done    confirmation_number = SUB-12345-1
             deposit_amount      = $500.00`,
      },
      {
        title: 'Replay: same capability, no LLM',
        code: `{
  "capability_id": "legacybank.lookup_member_balance",
  "inputs":  { "member_id": "12345" },
  "outcome": "success",
  "outputs": { "savings_balance": "$4210.55" }
}`,
        caption:
          'The saved capability takes the member ID as an input and returns the same balance discovery found, without calling the model.',
      },
      {
        title: 'Replay: a locked account is a result, not a crash',
        code: `{
  "capability_id": "legacybank.lookup_member_balance",
  "inputs":  { "member_id": "99999" },
  "outcome": "business_outcome",
  "business_outcome_type":   "permission_denied",
  "business_outcome_detail": "Access Denied."
}`,
        caption:
          'Missing members and locked accounts come back as structured business outcomes that a caller can act on.',
      },
    ],
    outcomes: [
      'Replayed the sub-account capability with a different member, account type and deposit than discovery ever saw, and it succeeded',
      'Missing members, locked accounts and validation errors return typed outcomes instead of failures',
      'Session expiry recovers by re-running the login steps and retrying once, tested with a shortened session timeout',
      'Human handoff tested end to end: the run paused, a person resumed it in the same browser window, and it continued',
      'Found and fixed a leak of typed passwords into the evidence logs, and added redaction that covers both the action log and the page snapshots',
    ],
    links: { github: 'https://github.com/rachitrevalia/computer-use-automation-system' },
    note: '',
  },
  {
    id: 5,
    slug: 'task-manager',
    category: 'personal',
    title: 'Task Manager Dashboard',
    subtitle: 'Full-stack Django app',
    tagline: 'Full-stack dashboard with login, deadlines and task delegation.',
    period: '',
    role: 'Solo project',
    client: '',
    context: 'Personal project',
    team: 'Solo',
    tech: ['Django', 'Python', 'JavaScript', 'CSS', 'SQLite', 'Bootstrap 5'],
    images: [`${P}/project1.png`],
    highlights: [],
    overview:
      'A task management system designed to streamline team collaboration and project organisation, built around task delegation, deadline tracking and team coordination.',
    contributions: [],
    features: [
      'User authentication with secure login / logout',
      'Task creation with title, description and deadline',
      'Task delegation: assign tasks to team members',
      'Dashboard showing all tasks in an organised grid',
      'Update and delete for the full task lifecycle',
      'Separate roles for task creators and assignees',
      'Responsive card-based UI',
    ],
    techDetails:
      "Built on Django's MTV architecture with SQLite for persistence. Authentication uses Django's built-in user management. The frontend uses Django templates, Bootstrap 5 for responsive design and vanilla JavaScript for interactions. CRUD operations go through Django's ORM.",
    outcomes: [],
    links: { github: 'https://github.com/rachitrevalia/django-project' },
    note: '',
  },
  {
    id: 6,
    slug: 'library-management',
    category: 'personal',
    title: 'Library Management System',
    subtitle: 'Terminal application',
    tagline: 'Terminal-based system for borrowing, returning and reserving books.',
    period: '',
    role: 'Solo project',
    client: '',
    context: 'Personal project',
    team: 'Solo',
    tech: ['Python', 'SQLite', 'OOP'],
    images: [`${P}/library-management.png`, `${P}/project3.png`],
    highlights: [],
    overview:
      'A command-line application that manages library operations including book inventory, borrowing and user management.',
    contributions: [],
    features: [
      'Book catalogue management',
      'Borrow and return functionality',
      'Book reservation system',
      'User account management',
      'Search and filter books by several criteria',
    ],
    techDetails:
      'Pure Python application using SQLite for storage. Uses object-oriented design and SQL queries for data manipulation.',
    outcomes: [],
    links: { github: 'https://github.com/rachitrevalia/library_management_system' },
    note: '',
  },
  {
    id: 7,
    slug: 'portfolio-website',
    category: 'personal',
    title: 'Personal Portfolio Website',
    subtitle: 'This site',
    tagline: 'Responsive developer portfolio with project case-study pages and a role-based CV download.',
    period: '',
    role: 'Solo project',
    client: '',
    context: 'Personal project',
    team: 'Solo',
    tech: ['React', 'JavaScript', 'CSS', 'Vercel'],
    images: [`${P}/portfolio.png`],
    highlights: [],
    overview:
      'Built to showcase my projects and technical background to recruiters and collaborators, designed and developed from scratch with a focus on clean UI and a smooth experience.',
    contributions: [],
    features: [
      'Projects grouped as industry, thesis and personal, with full-page case studies',
      'Role-based CV download (tailored CVs plus a main CV)',
      'Typewriter animation cycling through role titles',
      'Dark theme with subtle motion',
      'Responsive layout and fade-in scroll animations',
    ],
    techDetails:
      'Single-page React application with component-based architecture, hash-based routing, CSS animations and React hooks for state. Deployed on Vercel.',
    outcomes: [],
    links: { github: 'https://github.com/rachitrevalia/portfolio' },
    note: '',
  },
];