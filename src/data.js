// Everything the site says lives here, so updating the portfolio
// means editing this one file.

export const links = {
  email: "rathorpriya1718@gmail.com",
  github: "https://github.com/Priya-Rathor",
  linkedin: "https://www.linkedin.com/in/priya-rathor-ai/",
  linkedinPosts: "https://www.linkedin.com/in/priya-rathor-ai/recent-activity/all/",
  resume:
    "https://drive.google.com/file/d/1TVu_9GYs4mKc7ykEcRaz67CjpTlIMQDW/view?usp=sharing",
  avatar: "https://github.com/Priya-Rathor.png?size=480",
};

const gh = (repo) => `https://github.com/Priya-Rathor/${repo}`;

export const numbers = [
  { value: "~70%", label: "less manual work for our recruiters at WebBee" },
  { value: "99%+", label: "uptime across 4 LLM services I run on AWS" },
  { value: "<1s", label: "retrieval over large document sets" },
  { value: "2+ yrs", label: "shipping GenAI to people who use it daily" },
];

export const pipeline = [
  { step: "Job posted", note: "recruiter fills a short form" },
  { step: "Applications in", note: "resumes parsed on arrival" },
  { step: "LLM + vector search", note: "every resume scored against the job" },
  { step: "Shortlist", note: "with a written reason for each pick" },
  { step: "Voice screening", note: "AI runs the first call" },
  { step: "Assessment", note: "auto-scored technical round" },
  { step: "Ready shortlist", note: "lands with the recruiter" },
];

export const featured = [
  {
    name: "TalkSync",
    kind: "Chrome extension",
    tags: ["Voice", "Agents"],
    blurb:
      "Live translated captions on top of a Google Meet call, so people who don't share a language can still follow the meeting. The extension streams captions to a FastAPI backend over a WebSocket. Gemini translates them, and Google Translate takes over if Gemini is down.",
    stack: ["FastAPI", "WebSockets", "Gemini", "Manifest V3"],
    code: gh("TalkSync-AI"),
  },
  {
    name: "Smart Hire AI",
    kind: "Recruiting tool",
    tags: ["RAG", "Full-stack"],
    blurb:
      "Drop in a pile of resume PDFs, then search them the way you'd ask a colleague: \"React devs with two years and a CS degree\". Each resume becomes a structured profile, goes into FAISS, and the best matches get ranked by an LLM.",
    stack: ["React", "Node", "FastAPI", "Gemini", "FAISS"],
    code: gh("Smart_Hire_AI"),
  },
  {
    name: "Business Doctor",
    kind: "Advisor agent",
    tags: ["Agents", "RAG"],
    blurb:
      "A chatbot for people starting a business. It walks you through the market, the numbers and the marketing plan one question at a time, searches the web when it needs fresh facts, and remembers where you left off.",
    stack: ["LangGraph", "FastAPI", "Tavily", "Streaming"],
    code: gh("AIBusinessDoctors"),
    live: "https://businessdoctorclientfrontend.vercel.app/",
  },
  {
    name: "ChatWithDoc",
    kind: "Document Q&A",
    tags: ["RAG"],
    blurb:
      "Upload a PDF or Word file and ask it questions. Every answer comes with the passages it was built from, so you can check it instead of taking the model's word for it.",
    stack: ["FastAPI", "sentence-transformers", "FAISS", "Gemini"],
    code: gh("chatwithDoc"),
    live: "https://priya-rathor.github.io/chatwithDoc/",
  },
  {
    name: "NeoCareerAI",
    kind: "Hackathon build",
    tags: ["Agents"],
    blurb:
      "A career assistant I built for a GenAI agents hackathon. It helps with your resume, finds roles that fit and runs mock interviews, with LangGraph deciding which helper should take each request.",
    stack: ["LangGraph", "FastAPI", "OpenAI", "Gemini"],
    code: gh("NeoCareerAI"),
    live: "https://priya-rathor.github.io/NeoCareerAI/",
  },
  {
    name: "Reddit Persona Analyzer",
    kind: "UX research",
    tags: ["Agents"],
    blurb:
      "Point it at a Reddit username and it reads their public posts and comments, then writes up a persona: interests, tone, how they write. Handy for UX research, and a little unsettling to try on yourself.",
    stack: ["Python", "LLM", "Reddit API"],
    code: gh("reddit_persona_analyzer"),
    live: "https://priya-rathor.github.io/reddit_persona_analyzer/",
  },
];

export const more = [
  {
    name: "Multi-agent writer",
    tags: ["Agents"],
    line: "Researcher, analyst and writer agents pass one task along in LangGraph.",
    code: gh("RAG-Multiagent-Project"),
  },
  {
    name: "Voice Assistant",
    tags: ["Voice"],
    line: "Speak, it transcribes, asks Gemini and reads the answer back.",
    code: gh("Voice-Assistant"),
  },
  {
    name: "AI_INNOV_JAM",
    tags: ["Agents"],
    line: "Grades student answers with GPT, Gemini and Groq side by side.",
    code: gh("AI_INNOV_JAM"),
  },
  {
    name: "Assessmentor",
    tags: ["Full-stack"],
    line: "Online assessment platform: Express and MongoDB API, AI grading service.",
    code: gh("assessmentor_backend"),
    live: "https://assessmentor-frontend.vercel.app/",
  },
  {
    name: "PDF Q&A",
    tags: ["RAG"],
    line: "Ask questions about your own PDFs with LangChain, Chroma and Gemini.",
    code: gh("RAG-Project"),
  },
  {
    name: "Medical Chatbot",
    tags: ["RAG"],
    line: "Answers from a medical reference book stored in Pinecone.",
    code: gh("Medical-Chatbot"),
  },
  {
    name: "Semantic Quote Search",
    tags: ["RAG", "ML"],
    line: "Find quotes by meaning with a fine-tuned sentence-transformer.",
    code: gh("SemanticQuoteRetrieverSite"),
  },
  {
    name: "Production Delay Predictor",
    tags: ["ML"],
    line: "Flags ERPNext manufacturing jobs that are likely to run late.",
    code: gh("production_delay_Model"),
  },
  {
    name: "Support Ticket Classifier",
    tags: ["ML"],
    line: "Sorts tickets by issue type and urgency and pulls out key details.",
    code: gh("CustomerSupportTicketClassifier"),
  },
  {
    name: "Book Recommender",
    tags: ["ML"],
    line: "Collaborative filtering on book ratings, served with Flask.",
    code: gh("BookRecommenderSystem"),
    live: "https://bookrecommendersystem-l6s0.onrender.com/",
  },
  {
    name: "Review Insights",
    tags: ["ML", "RAG"],
    line: "Cleans e-commerce reviews and answers questions about them.",
    code: gh("CustomerReviewSite"),
  },
  {
    name: "Resume ATS Checker",
    tags: ["Full-stack"],
    line: "Compares a resume with a job description and lists what's missing.",
    code: gh("ResumeATS"),
  },
  {
    name: "AI Cheat Sheet Creator",
    tags: ["Full-stack"],
    line: "Type a topic, get a one-page cheat sheet. React, Node and Python.",
    code: gh("AICheatSheetCreator"),
  },
  {
    name: "Interview Question Generator",
    tags: ["RAG"],
    line: "Turns a PDF into interview questions and answers, exported to CSV.",
    code: gh("InterviewQuesCreatorAPP"),
  },
  {
    name: "MCQ Generator",
    tags: ["Agents"],
    line: "Pick a subject and a count, get a multiple-choice quiz.",
    code: gh("MCQ_project"),
  },
  {
    name: "CrewAI Blog Writer",
    tags: ["Agents"],
    line: "Two agents research a YouTube channel and write a blog post from it.",
    code: gh("crewAI"),
  },
  {
    name: "Telegram Bot",
    tags: ["Agents"],
    line: "An OpenAI chat bot for Telegram, built with aiogram.",
    code: gh("TelegramChatbot"),
  },
  {
    name: "Warehouse SKU Mapper",
    tags: ["Full-stack"],
    line: "Suggests SKU mappings for products that aren't mapped yet.",
    code: gh("Warehouse-Management-System-Development"),
  },
  {
    name: "Job Portal",
    tags: ["Full-stack"],
    line: "MERN job board where employers post and candidates apply.",
    code: gh("JOB_SEEKING_WEBSITE"),
  },
  {
    name: "ML notebooks",
    tags: ["ML"],
    line: "My notes from regression to neural nets, plus interview Q&A.",
    code: gh("Machine-learning"),
  },
];

export const filters = ["All", "Agents", "RAG", "Voice", "ML", "Full-stack"];

export const jobs = [
  {
    role: "Applied AI Engineer",
    company: "WebBee Global",
    where: "Agra · Full-time",
    when: "Apr 2026 – now",
    summary: "Building AI tools for our own hiring team.",
    points: [
      "Built the recruitment system end to end: job creation, application intake, LLM resume screening, candidate messages and live status tracking.",
      "Wrote the resume scoring engine. It matches candidates to the job with a vector database and gives a plain reason for every shortlist, so recruiters can disagree with it.",
      "Set up AI voice interviews (LLM, speech-to-text, text-to-speech) with scheduling, transcripts and scorecards.",
      "Added an auto-scored assessment round and connected the whole thing with n8n and webhooks. Recruiters now do about 70% less by hand.",
    ],
  },
  {
    role: "AI Developer",
    company: "Loop Techno Systems",
    where: "Greater Noida · Freelance",
    when: "Jan – Mar 2026",
    summary: "A short stint on generative video.",
    points: [
      "Trained and fine-tuned GAN and LLM-based models for AI video generation.",
      "Used AirLLM to run large models on GPUs that really shouldn't have been able to hold them.",
      "Ran a lot of experiments on architectures and training settings to get better output, faster.",
    ],
  },
  {
    role: "Python Developer, GenAI",
    company: "OMR India Outsources",
    where: "Agra · Full-time",
    when: "Nov 2024 – Dec 2025",
    summary: "My first job putting GenAI into real production work.",
    points: [
      "Built RAG pipelines with LangChain, LangGraph, FAISS and Weaviate, with sub-second search over large document sets.",
      "Brought OpenAI GPT and Mistral into production apps and traced every chain in LangSmith, which is how we caught most hallucinations early.",
      "Deployed 4 LLM APIs on AWS (EC2, S3, RDS) with FastAPI, Docker and GitHub Actions. They stayed up more than 99% of the time.",
      "Wired LLM output into business systems with n8n and Make.com while keeping token bills sensible.",
    ],
  },
];

export const toolkit = [
  { group: "Models", items: "OpenAI, Claude, Gemini, Mistral, Llama, Hugging Face" },
  { group: "Agents & RAG", items: "LangChain, LangGraph, LangSmith, MCP, CrewAI" },
  { group: "Vector stores", items: "FAISS, Pinecone, ChromaDB, Weaviate, Qdrant" },
  { group: "Backend", items: "Python, FastAPI, PostgreSQL, MongoDB, Redis" },
  { group: "Infra", items: "AWS (EC2, S3, RDS), Docker, GitHub Actions, RunPod" },
  { group: "Automation", items: "n8n, Make.com, webhooks" },
  { group: "Front end, when needed", items: "React, Tailwind, plain JavaScript" },
];

export const quirks = [
  "I'll rewrite a prompt eleven times before admitting the retriever was the problem.",
  "If it isn't traced, I don't believe it happened.",
  "Every new agent framework gets at least one evening of my attention.",
];

export const posts = [
  {
    title: "ML or DL first?",
    line: "Why I still think machine learning basics should come before deep learning, and where each one actually wins.",
  },
  {
    title: "What a cats vs dogs classifier taught me",
    line: "A beginner CNN project that ended up teaching me feature extraction, augmentation and why models overfit.",
  },
  {
    title: "Demos are easy, production isn't",
    line: "LLM apps are distributed systems built around a model. Notes on evaluation, orchestration and monitoring.",
  },
  {
    title: "Twelve years of AI, in order",
    line: "From AlexNet to LoRA: how the breakthroughs stacked up, and why most of them only looked sudden.",
  },
];

export const education = [
  { title: "MCA", place: "AKTU", detail: "CGPA 8.05" },
  { title: "BSc, Mathematics", place: "Dr Bhimrao Ambedkar University", detail: "" },
];

export const certs = [
  "Data Science & Machine Learning, Coding Ninjas",
  "Generative AI, Microsoft & LinkedIn",
  "Developer Job Simulation, Accenture Nordics (Forage)",
];
