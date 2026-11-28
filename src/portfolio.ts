export const projects = [
  {
    id: 'surveyguard',
    name: 'SurveyGuard',
    category: 'Survey operations & data privacy',
    description: 'A final-year project for designing surveys, collecting interviews in the field, and reviewing data quality before release.',
    repository: 'https://github.com/sundarammss/SurveyGuard',
    flow: ['Interview', 'FastAPI', 'Celery'],
    highlights: [
      {
        title: 'Offline interviews and public links',
        detail: 'An XState survey runner applies skip logic. Enumerators capture GPS and timing, save drafts and completed interviews in IndexedDB, and sync when back online. Public links support expiry and response limits. LiteLLM calls OpenRouter for question and skip-logic suggestions.',
      },
      {
        title: 'Fraud scoring and review',
        detail: 'Redis-backed Celery workers score five features with scikit-learn’s Isolation Forest. An evaluation harness injects synthetic anomalies and reports precision, recall, and F1.',
      },
      {
        title: 'Privacy and analytics',
        detail: 'Microsoft Presidio redacts free text. Anonymization workflows cover survey responses and external CSV/XLSX files, with k-anonymity and optional ℓ-diversity checks for dataset releases. A MySQL outbox feeds Parquet exports that DuckDB queries for dashboards.',
      },
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'TanStack Router / Query', 'Tailwind CSS', 'XState', 'IndexedDB', 'MySQL', 'Celery', 'Redis', 'LiteLLM', 'OpenRouter', 'scikit-learn', 'Microsoft Presidio', 'DuckDB', 'PyArrow / Parquet'],
  },
  {
    id: 'ai-os',
    name: 'AI-OS',
    category: 'Academic intelligence',
    description: 'An academic platform for identifying where students may need support and finding relevant passages in course materials.',
    repository: 'https://github.com/sundarammss/AI-OS',
    flow: ['Study materials', 'Celery', 'ChromaDB'],
    highlights: [
      {
        title: 'Explainable exam risk',
        detail: 'A scikit-learn logistic regression model estimates the probability of scoring below a support threshold in end-semester exams. Student and staff dashboards show the records that contributed to each estimate. The demo uses synthetic historical results.',
      },
      {
        title: 'Semantic search',
        detail: 'Redis-backed Celery workers extract text from PDF, DOCX, and TXT files and ingest timestamped YouTube transcript chunks. ChromaDB retrieves passages by embedding similarity. Garage provides S3-compatible file storage.',
      },
      {
        title: 'Course-based peer matching',
        detail: 'The service ranks classmates by distinct courses shared in the same term and excludes blocked peers, pending requests, and existing connections.',
      },
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'TanStack Start / Query', 'Tailwind CSS', 'Zustand', 'MySQL', 'SQLAlchemy', 'Alembic', 'Celery', 'Redis', 'ChromaDB', 'Garage S3', 'scikit-learn'],
  },
  {
    id: 'streamchat',
    name: 'StreamChat',
    category: 'Live video & realtime chat',
    description: 'A broadcasting platform with a host studio, a viewer experience, and moderated chatrooms.',
    repository: 'https://github.com/sundarammss/StreamChat',
    flow: ['Chat client', 'Room actor', 'PostgreSQL'],
    highlights: [
      {
        title: 'LiveKit media and broadcast lifecycle',
        detail: 'LiveKit carries WebRTC audio and video. The Rust service issues media grants, processes signed webhooks, and reconciles room state. Grants and webhooks are tested. Full host-to-viewer playback is pending end-to-end testing.',
      },
      {
        title: 'Actor-per-room chat',
        detail: 'Tokio room actors handle WebSocket messages, presence, and reactions. Sequenced history supports reconnect recovery, idempotent sends prevent duplicates, and bounded channels let the server evict slow consumers.',
      },
      {
        title: 'Moderation and persistence',
        detail: 'Role-based mute, ban, and message deletion create durable audit records. PostgreSQL and SQLx store sessions, broadcasts, and chat history. Redis is optional for single-use WebSocket tickets and rate limiting.',
      },
    ],
    stack: ['Rust', 'Tokio', 'Axum', 'SQLx', 'PostgreSQL', 'Redis (optional)', 'LiveKit', 'WebRTC', 'WebSockets', 'React', 'TypeScript', 'TanStack Router / Query', 'Tailwind CSS', 'Docker Compose'],
  },
] as const

export const toolkit = [
  { name: 'Languages', tools: 'Python · Rust · TypeScript · JavaScript · Java · C++ · SQL' },
  { name: 'Frontend', tools: 'React · TanStack Start, Router & Query · Tailwind CSS · XState · Zustand · Vite' },
  { name: 'Backend & realtime', tools: 'FastAPI · Axum · Tokio · Celery · Node.js · Express.js · Jakarta EE · LiveKit · WebSockets · WebRTC' },
  { name: 'Databases & storage', tools: 'MySQL · PostgreSQL · MongoDB · Redis · ChromaDB · DuckDB · Garage S3 · SQLAlchemy · Alembic · SQLx · PyArrow / Parquet' },
  { name: 'Machine learning & AI', tools: 'scikit-learn · PyTorch · LiteLLM · OpenRouter · Microsoft Presidio · LangChain · LangGraph' },
  { name: 'Development & testing', tools: 'Linux · Bash · cURL · Git · GitHub · Docker Compose · Postman · pytest · Vitest · k6 · Vercel' },
]

export const experience = [
  {
    role: 'Project Trainee',
    organization: 'Zoho',
    dates: 'Sep–Oct 2026',
    detail: 'Studied enterprise Java and Jakarta EE, explored server-side application architecture, and practiced Git branching and merging.',
  },
  {
    role: 'Software Development Intern',
    organization: 'Chennai Institute of Technology',
    dates: 'Nov 2025–Jan 2026',
    detail: 'Delivered 15+ FastAPI REST endpoints for Campus Connect, supporting student and administrator workflows. Used Postman to validate requests and responses and troubleshoot backend integrations.',
  },
]
