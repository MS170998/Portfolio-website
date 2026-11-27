export const email = "smayankanand3@gmail.com";

export const socials = [
  { label: "GitHub", href: "https://github.com/MS170998" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mayanksingh17" },
  { label: "X", href: "https://twitter.com/MS17092" },
];

// Shared by the nav bar and the command menu so both use the same names.
export const navLinks = [
  { id: "home", label: "Home" },
  { id: "pipeline", label: "Ship" },
  { id: "work", label: "Products" },
  { id: "stack", label: "Skills" },
  { id: "experience", label: "Experience" },
];

export const stats = [
  { value: 5, suffix: "+", label: "years shipping production software" },
  { value: 50, suffix: "%", label: "faster deployments through CI/CD" },
  { value: 60, suffix: "%", label: "fewer manual deployment steps" },
  { value: 30, suffix: "%", label: "faster AI document processing" },
];

export const pipelineStages = [
  {
    id: "code",
    label: "Code",
    title: "Write it clean",
    body: "Backend services and REST APIs in Node.js and Python, Go for platform infrastructure, and React + TypeScript dashboards, all built with Clean Architecture.",
    tools: ["Node.js", "Python", "Go · infra", "React", "TypeScript"],
    log: "tests passed · 0 lint warnings",
  },
  {
    id: "build",
    label: "Build",
    title: "Automate the boring parts",
    body: "Every push builds, tests, and versions itself. Pipelines replace runbooks and checklists.",
    tools: ["Jenkins", "CI/CD", "Bash"],
    log: "pipeline #482 passed in 3m 12s",
  },
  {
    id: "ship",
    label: "Containerize",
    title: "Package once, run anywhere",
    body: "Docker images and Helm charts that behave the same on a laptop, in staging, and in production.",
    tools: ["Docker", "Helm", "OpenShift"],
    log: "image pushed · api:1.14.2 · 48 MB",
  },
  {
    id: "deploy",
    label: "Deploy",
    title: "GitOps to the cloud",
    body: "Declarative rollouts to AWS EKS, EC2, and IBM Cloud. Deployment time cut from 40 minutes to 20.",
    tools: ["Kubernetes", "Argo CD", "AWS EKS", "IBM Cloud"],
    log: "argocd: synced · 3/3 pods healthy",
  },
  {
    id: "observe",
    label: "Observe",
    title: "Keep it healthy",
    body: "Structured logging, monitoring, and root cause analysis, so issues are found before users notice.",
    tools: ["Logging", "Monitoring", "RCA", "Linux"],
    log: "p99 142ms · error rate 0.02%",
  },
];

// Each skill is [label, icon]. Icons are brand marks from ./brandIcons.js,
// or generic line icons (see LINE_ICONS in components/SkillIcon.jsx).
export const skillGroups = [
  {
    title: "Backend",
    items: [
      ["Node.js", "nodedotjs"],
      ["Python", "python"],
      ["REST APIs", "api"],
      ["Clean Architecture", "layers"],
    ],
  },
  {
    title: "Platform & Infra",
    items: [
      ["Go · infra tooling", "go"],
      ["Docker", "docker"],
      ["Kubernetes", "kubernetes"],
      ["OpenShift", "redhatopenshift"],
      ["Helm", "helm"],
    ],
  },
  {
    title: "Cloud",
    items: [
      ["AWS", "amazonwebservices"],
      ["EKS", "amazoneks"],
      ["EC2", "amazonec2"],
      ["ECS", "amazonecs"],
      ["IBM Cloud", "cloud"],
    ],
  },
  {
    title: "CI/CD & GitOps",
    items: [
      ["Jenkins", "jenkins"],
      ["Argo CD", "argo"],
      ["Pipelines", "pipeline"],
      ["Deployment automation", "rocket"],
    ],
  },
  {
    title: "AI apps",
    items: [
      ["RAG", "book"],
      ["LangChain", "langchain"],
      ["LangGraph", "langgraph"],
      ["IBM watsonx", "watsonx"],
      ["Semantic search", "search"],
    ],
  },
  {
    title: "Frontend",
    items: [
      ["React", "react"],
      ["TypeScript", "typescript"],
      ["JavaScript", "javascript"],
      ["HTML & CSS", "html5"],
    ],
  },
  {
    title: "Data & Messaging",
    items: [
      ["SQL", "database"],
      ["MongoDB", "mongodb"],
      ["Milvus", "milvus"],
      ["InfluxDB", "influxdb"],
      ["Kafka", "apachekafka"],
      ["RabbitMQ", "rabbitmq"],
    ],
  },
  {
    title: "Operations",
    items: [
      ["Linux", "linux"],
      ["Monitoring", "activity"],
      ["Troubleshooting", "wrench"],
      ["Root cause analysis", "target"],
    ],
  },
];

export const experiences = [
  {
    company: "IBM",
    team: "India Software Labs",
    role: "Software Engineer II",
    date: "2024 — Present",
    current: true,
    summary:
      "Backend services, cloud deployments, and AI workflows for infrastructure utilization analysis and capacity planning.",
    metrics: [
      ["40 → 20 min", "deployment time on AWS EKS"],
      ["−50%", "deploy time via CI/CD"],
      ["−30%", "document processing time"],
    ],
    details: [
      "Build and maintain backend services in Python, plus Go-based platform tooling, for infrastructure utilization analysis and capacity planning.",
      "Develop REST APIs for application integration, document processing, and AI workflows.",
      "Package applications with Docker and deploy them on AWS EKS and EC2 for scale and availability.",
      "Automate builds, tests, and deployments through CI/CD pipelines.",
      "Build document-processing and question-answering workflows with LangChain, Milvus, and IBM watsonx.ai over PDF, Excel, and JSON.",
      "Develop React and TypeScript dashboards for infrastructure monitoring and capacity planning.",
      "Apply structured logging, monitoring, and error handling for maintenance and troubleshooting.",
    ],
    tags: ["Python", "AWS EKS", "Docker", "CI/CD", "LangChain", "React", "Go · infra"],
  },
  {
    company: "Deloitte USI",
    team: "Analyst",
    role: "Analyst",
    date: "2021 — 2024",
    summary:
      "Containerized applications and deployment automation across development, testing, and staging.",
    metrics: [
      ["10 → 4", "manual deployment steps"],
      ["2h → 30m", "recurring task, after automation"],
      ["2 awards", "Outstanding 2022 · Applause 2023"],
    ],
    details: [
      "Developed and deployed Node.js and Python applications, plus Go infrastructure tooling, in containerized environments.",
      "Managed deployments with Docker, Kubernetes, and AWS across development, testing, and staging.",
      "Enhanced CI/CD workflows, reducing manual deployment steps by 60%.",
      "Automated recurring operational tasks with Python and Bash, cutting hands-on time by 20–25%.",
      "Investigated production issues, performed root cause analysis, and improved stability.",
    ],
    tags: ["Node.js", "Python", "Kubernetes", "Docker", "AWS", "Bash"],
  },
];

export const credentials = [
  ["AWS Solutions Architect Associate · Intellipaat", "2022"],
  ["AWS Cloud Practitioner · AWS", "2022"],
  ["Computer Science · Parul University", "2016 — 2020"],
];
