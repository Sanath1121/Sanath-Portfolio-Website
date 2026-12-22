export type MockupId = "tri-agent" | "bloodbridge" | "marketpulsex";

export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  headline: string;
  subheadline: string;
  summary: string;
  availability: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinLabel: string;
  resumeUrl: string;
  resumePageUrl: string;
  spokenLanguages: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface Milestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  location?: string;
  badge?: string;
  narrative: string;
  highlights: string[];
  tags: string[];
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  period: string;
  problem: string;
  architecture: string[];
  impact: string[];
  stack: string[];
  mockupId: MockupId;
  /**
   * Optional path to a real screenshot placed in /public/projects/...
   * When defined, the preview frame renders the image instead of the coded UI mockup.
   * Example: "/projects/bloodbridge.png"
   */
  previewImage?: string;
  githubUrl?: string;
  githubNote?: string;
  liveUrl?: string;
}

export interface ExperimentProject {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  status: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  skills: string[];
}

export interface FoundationGroup {
  title: string;
  items: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  organizationFull: string;
  period: string;
  rating?: string;
  sourceUrl?: string;
  bullets: string[];
}

export interface LeadershipEntry {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
}

export interface ContactConfig {
  heading: string;
  description: string;
  /**
   * TODO: Add your Formspree (https://formspree.io/f/your-id) or Web3Forms endpoint here
   * to enable direct POST submissions from the static site.
   * When left blank, the form validates input, copies the message, and opens a pre-filled
   * mailto: draft with a Sonner confirmation toast.
   */
  formEndpoint: string;
}

export interface PortfolioData {
  profile: ProfileData;
  chapters: ChapterMeta[];
  education: EducationEntry[];
  milestones: Milestone[];
  achievements: string[];
  caseStudies: CaseStudy[];
  experiments: ExperimentProject[];
  skillGroups: SkillGroup[];
  foundations: FoundationGroup[];
  experience: ExperienceEntry[];
  leadership: LeadershipEntry[];
  contact: ContactConfig;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const portfolio: PortfolioData = {
  profile: {
    name: "Vemula Sanath Chandra",
    monogram: "sanath.dev",
    role: "AI Engineer & Full-Stack Developer",
    headline:
      "Computer Science Engineering student building AI automation, backend, and full-stack systems with Python, FastAPI, Node.js, React.js, Docker, and Kubernetes.",
    subheadline:
      "B.Tech CSE at Anurag University ('27) · Ex-AI Engineering Intern at IISPPR · Secretary, Business Intelligence Club (2024–2026).",
    summary:
      "Fourth-year Computer Science Engineering student at Anurag University building AI automation, backend and full-stack systems with Python, FastAPI, Node.js, React.js, Docker and Kubernetes. Completed an AI Engineering internship at IISPPR and served as Secretary of the Business Intelligence Club.",
    availability: "Open to SWE & AI Engineering Roles · Class of 2027",
    location: "Hyderabad, India",
    email: "sanathchandra2005@gmail.com",
    phone: "",
    github: "https://github.com/Sanath1121",
    githubHandle: "github.com/Sanath1121",
    linkedin: "https://www.linkedin.com/in/sanath-chandra-vemula-b9366b317",
    linkedinLabel: "linkedin.com/in/sanath-chandra-vemula-b9366b317",
    resumeUrl: `${basePath}/resume.pdf`,
    resumePageUrl: "/resume/",
    spokenLanguages: ["English", "Telugu", "Hindi"],
  },

  chapters: [
    { id: "chapter-01", number: "01", title: "The Hook", shortTitle: "Hook" },
    { id: "chapter-02", number: "02", title: "The Journey", shortTitle: "Journey" },
    { id: "chapter-03", number: "03", title: "Case Studies", shortTitle: "Projects" },
    { id: "chapter-04", number: "04", title: "Technical Arsenal", shortTitle: "Skills" },
    { id: "chapter-05", number: "05", title: "The Next Chapter", shortTitle: "Contact" },
  ],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Anurag University, Hyderabad",
      period: "2023 – 2027",
      detail: "CGPA: 7.55/10",
    },
    {
      degree: "Intermediate (Class XII)",
      institution: "Nano Junior College",
      period: "2021 – 2023",
      detail: "91%",
    },
    {
      degree: "Secondary School (Class X)",
      institution: "Johnson Grammar School (CBSE)",
      period: "2021",
      detail: "73.8%",
    },
  ],

  milestones: [
    {
      id: "cs-foundations",
      period: "2023 – 2024",
      title: "Core CS Foundations",
      organization: "Anurag University · B.Tech CSE",
      narrative:
        "Built a strong systems foundation across Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Computer Networks while developing fluency in Python, Java, C, and SQL.",
      highlights: [
        "Mastered algorithmic problem solving and relational schema design",
        "Adopted clean version-control and modular engineering habits from day one",
      ],
      tags: ["DSA", "OOP", "DBMS", "OS", "Python", "Java", "C", "SQL"],
    },
    {
      id: "fullstack-distributed",
      period: "2024 – 2025",
      title: "Full-Stack & Distributed Systems",
      organization: "Independent Engineering Builds",
      narrative:
        "Transitioned from textbook concepts to real-time, containerized systems—shipping full-stack platforms, microservices, and ML pipelines engineered around latency, reliability, and measurable outcomes.",
      highlights: [
        "Built BloodBridge: MERN emergency blood platform with Socket.io SOS alerts, Donor Reliability Score (DRS), and Leaflet maps",
        "Architected MarketPulseX: 5+ FastAPI REST endpoints and 3 containerized microservices on Kubernetes with sub-second WebSocket alerts",
        "Built an AI-Driven Drug Discovery ML pipeline reducing dataset preparation time by an estimated 40%",
      ],
      tags: ["MERN", "FastAPI", "Socket.io", "WebSockets", "Docker", "Kubernetes"],
    },
    {
      id: "leadership-mentorship",
      period: "2024 – 2026",
      title: "Technical Leadership & Mentorship",
      organization: "Secretary · Business Intelligence Club (BIC), Anurag University",
      badge: "5+ Events · 100+ Mentored",
      narrative:
        "Led club execution alongside faculty and student teams to bridge academic theory and applied analytics—planning curriculum, running workshops and hackathons, and reviewing member deliverables.",
      highlights: [
        "Organized 5+ technical workshops and hackathons reaching 60 to 100 students per event",
        "Mentored 100+ students in Power BI, Tableau, and Microsoft Excel through real-world business analytics problems",
        "Prepared workshop plans, training material, and session reports while assigning tasks and evaluating BIC team member work",
      ],
      tags: ["Leadership", "Hackathons", "Power BI", "Tableau", "Qlik Sense", "Excel"],
    },
    {
      id: "production-ai",
      period: "May – Aug 2026 · Current Focus",
      title: "Production Multi-Agent AI Engineering",
      organization: "AI Engineering Intern (Part-Time) · IISPPR",
      badge: "Rated: Very Good",
      narrative:
        "Engineered and containerized Tri-Agent Flow V2 for the International Institute of SDGs & Public Policy Research—orchestrating PDF/text dissertation evaluation workflows on Google Vertex AI behind an authenticated webhook.",
      highlights: [
        "Built Tri-Agent Flow V2 in n8n using Gemini Pro & Flash on Google Vertex AI against a structured rubric",
        "Designed a deterministic JS regex citation-auditing engine without relying on LLM counts, plus PostgreSQL telemetry and retry handling",
        "Containerized with Docker Compose behind an authenticated webhook and delivered a web progress dashboard",
      ],
      tags: ["Vertex AI", "Gemini Pro/Flash", "n8n", "PostgreSQL", "Webhooks", "Docker Compose"],
    },
  ],

  achievements: [
    "3rd Prize, University Hackathon: Automated Accessibility Checker Chrome Extension.",
    "AI Engineering internship at IISPPR completed with a \"Very Good\" performance rating.",
    "MERN Stack Industry Training, Suntek Corporation (2026).",
  ],

  caseStudies: [
    {
      id: "tri-agent-flow",
      index: "01",
      title: "Tri-Agent Flow V2",
      tagline: "AI-assisted dissertation supervision & deterministic citation-auditing pipeline",
      category: "AI Engineering · IISPPR",
      period: "May – Aug 2026",
      problem:
        "Academic reviewers manually audited full-length policy dissertations for rubric quality and bibliography accuracy—creating bottlenecks, inconsistent scoring, and false-positive flags from naive single-prompt LLM checks.",
      architecture: [
        "Built backend orchestration in n8n accepting PDFs or pasted text and returning section-by-section feedback with a submission-readiness verdict using Gemini Pro & Flash on Google Vertex AI.",
        "Designed a deterministic, regex-based citation-auditing engine in JavaScript to cross-check citations against the bibliography and flag recency issues without relying on LLM counts.",
        "Implemented retry and rate-limit handling with PostgreSQL telemetry, a web progress dashboard, and Docker Compose deployment behind an authenticated webhook.",
      ],
      impact: [
        "Refined negative prompt constraints through iterative testing to reduce false-positive flags on legitimate methodological choices.",
        "Containerized full pipeline behind an authenticated webhook for reproducible institutional deployment.",
        "Completed AI Engineering internship at IISPPR with a \"Very Good\" performance rating.",
      ],
      stack: [
        "Vertex AI",
        "Gemini Pro/Flash",
        "n8n",
        "JavaScript",
        "PostgreSQL",
        "Webhooks",
        "Docker Compose",
      ],
      mockupId: "tri-agent",
      // TODO: Optional real screenshot -> previewImage: "/projects/tri-agent.png",
      githubUrl: "https://github.com/Sanath1121/Triagent-Supervisor-AI",
    },
    {
      id: "bloodbridge",
      index: "02",
      title: "BloodBridge",
      tagline: "Real-time emergency blood donor & hospital SOS coordination platform",
      category: "Full-Stack · Real-Time Geo",
      period: "2025",
      problem:
        "During urgent blood shortages, hospitals and patients lose critical minutes contacting disconnected lists without knowing donor reliability, medical cooldown status, or real-time proximity.",
      architecture: [
        "Developed a MERN platform connecting donors, patients, hospitals, and administrators to speed up emergency blood procurement with secure JWT role-based authentication.",
        "Implemented real-time donor notifications via Socket.io, hospital SOS broadcasting, Leaflet maps for donors and blood banks, and i18next multilingual support.",
        "Designed a Donor Reliability Score (DRS) algorithm to prioritize reliable donors and reduce no-shows, plus automated 90-day cooldown management via Node-Cron based on medical guidelines.",
      ],
      impact: [
        "Prioritized reliable, cooldown-cleared donors directly inside urgent hospital SOS requests.",
        "Shipped live production deployment with multilingual UI and real-time geo-map coordination.",
      ],
      stack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.io",
        "Leaflet",
        "JWT",
        "Node-Cron",
        "i18next",
        "Tailwind CSS",
      ],
      mockupId: "bloodbridge",
      // TODO: Optional real screenshot -> previewImage: "/projects/bloodbridge.png",
      githubUrl: "https://github.com/Sanath1121/Emergency-Blood-Connector",
      liveUrl: "https://emergency-blood-connector.vercel.app",
    },
    {
      id: "marketpulsex",
      index: "03",
      title: "MarketPulseX",
      tagline: "AI-powered global supply chain disruption & financial risk intelligence",
      category: "Distributed Systems · AI",
      period: "2025",
      problem:
        "Supply chain teams struggle to convert live global news feeds into structured, validated disruption signals and actionable financial risk scores before bottlenecks cascade.",
      architecture: [
        "Built a real-time engine processing live news feeds to detect and assess supply chain disruptions.",
        "Developed 5+ FastAPI REST API endpoints for event detection, validation, and impact scoring paired with financial risk assessment models.",
        "Engineered WebSocket alerts with sub-second latency and containerized 3 backend microservices with Docker deployed on Kubernetes.",
      ],
      impact: [
        "Delivered sub-second disruption alerts over persistent WebSocket channels.",
        "Containerized 3 isolated backend microservices on Kubernetes for clean scaling and fault isolation.",
      ],
      stack: ["Python", "FastAPI", "WebSockets", "Docker", "Kubernetes"],
      mockupId: "marketpulsex",
      // TODO: Optional real screenshot -> previewImage: "/projects/marketpulsex.png",
      githubUrl: "https://github.com/Jaswanth-K1210/MarketPulse",
    },
  ],

  experiments: [
    {
      id: "drug-discovery",
      title: "AI-Driven Drug Discovery Platform",
      category: "Machine Learning · Bioinformatics",
      description:
        "End-to-end ML pipeline processing molecular datasets with 5+ engineered features for drug-candidate prediction and drug-target interaction modeling.",
      highlights: [
        "Streamlined data preprocessing, reducing dataset preparation time by an estimated 40% through automation.",
        "Evaluated drug-target interaction models consistently across multiple experiment configurations.",
      ],
      stack: ["Python", "Machine Learning", "Bioinformatics"],
      githubUrl: "https://github.com/Sanath1121",
      status: "~40% Faster Prep",
    },
    {
      id: "accessibility-checker",
      title: "Automated Accessibility Checker",
      category: "University Hackathon · Chrome Extension",
      description:
        "Browser extension built for a university hackathon to automatically audit webpage accessibility issues and surface actionable checks for developers.",
      highlights: [
        "Awarded 3rd Prize at the University Hackathon.",
        "Designed for rapid, in-browser accessibility inspection without leaving the page.",
      ],
      stack: ["Chrome Extension", "JavaScript", "Accessibility"],
      githubUrl: "https://github.com/Sanath1121",
      status: "3rd Prize",
    },
  ],

  skillGroups: [
    {
      id: "ai-agentic",
      title: "AI & Agentic Systems",
      subtitle: "Primary Differentiator · Multi-Agent Orchestration & LLM Reliability",
      featured: true,
      skills: [
        "Vertex AI",
        "Gemini Models",
        "Multi-Agent Systems",
        "Prompt Engineering",
        "LLM Applications",
        "LangChain",
        "AI Automation",
        "n8n",
      ],
    },
    {
      id: "languages",
      title: "Languages",
      subtitle: "Systems, scripting & full-stack fluency",
      skills: ["Python", "Java", "C", "JavaScript", "TypeScript", "SQL"],
    },
    {
      id: "frontend",
      title: "Frontend & UI",
      subtitle: "Editorial, accessible & responsive interfaces",
      skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
    },
    {
      id: "backend-db",
      title: "Backend & Databases",
      subtitle: "APIs, real-time sockets, webhooks & data stores",
      skills: [
        "Node.js",
        "Express.js",
        "FastAPI",
        "REST APIs",
        "WebSockets",
        "Webhooks",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "SQLite",
      ],
    },
    {
      id: "cloud-devops",
      title: "Cloud, DevOps & Tools",
      subtitle: "Containerization, deployment & engineering workflow",
      skills: [
        "Docker",
        "Kubernetes",
        "Git",
        "GitHub",
        "Render",
        "Vercel",
        "Postman",
        "VS Code",
      ],
    },
  ],

  foundations: [
    {
      title: "Core CS",
      items: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering",
      ],
    },
    {
      title: "Data Analytics",
      items: ["Power BI", "Tableau", "Qlik Sense", "Microsoft Excel"],
    },
  ],

  experience: [
    {
      role: "AI Engineering Intern (Part-Time)",
      company: "IISPPR",
      organizationFull: "International Institute of SDGs & Public Policy Research",
      period: "May 2026 – Aug 2026",
      rating: "Performance rating: Very Good",
      sourceUrl: "https://github.com/Sanath1121/Triagent-Supervisor-AI",
      bullets: [
        "Built the backend and orchestration for Tri-Agent Flow V2, an AI-assisted dissertation supervision pipeline that accepts PDFs or pasted text and returns section-by-section feedback with a submission-readiness verdict.",
        "Orchestrated a multi-agent evaluation workflow in n8n, using Gemini Pro and Flash on Google Vertex AI to assess full-length dissertations against a structured rubric.",
        "Designed a deterministic, regex-based citation-auditing engine in JavaScript to cross-check citations against the bibliography and flag recency issues without relying on LLM counts.",
        "Refined negative prompt constraints through iterative testing to reduce false-positive flags on legitimate methodological choices.",
        "Implemented retry and rate-limit handling for API calls, with telemetry and reports logged to PostgreSQL.",
        "Built a web dashboard (HTML, CSS, JavaScript) to show submission progress and feedback results.",
        "Containerized the system with Docker Compose and deployed it behind an authenticated webhook.",
      ],
    },
  ],

  leadership: [
    {
      role: "Secretary, Business Intelligence Club (BIC)",
      organization: "Anurag University",
      period: "2024 – 2026",
      bullets: [
        "Organized 5+ technical workshops and hackathons reaching 60 to 100 students per event.",
        "Mentored 100+ students in Power BI, Tableau, and Microsoft Excel through real-world business analytics problems.",
        "Prepared workshop plans and training material, and wrote session documents and reports.",
        "Assigned tasks to BIC team members and evaluated their work with feedback.",
      ],
    },
  ],

  contact: {
    heading: "Let's build something reliable together.",
    description:
      "I'm actively looking for software engineering & AI engineering internships, Class of 2027 campus placement opportunities, and focused freelance technical builds.",
    // TODO: Paste your Formspree or Web3Forms URL below to enable direct POST submissions.
    // Leaving it empty activates the built-in validated mailto: fallback + Sonner toast.
    formEndpoint: "",
  },
};
