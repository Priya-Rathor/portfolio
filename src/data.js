// All the words on the site live in this file.

export const profile = {
  name: "Priya Rathor",
  title: "GenAI Engineer",
  tagline: "I build RAG systems, agents and voice bots that real teams use every day.",
  email: "rathorpriya1718@gmail.com",
  github: "https://github.com/Priya-Rathor",
  linkedin: "https://www.linkedin.com/in/priya-rathor-ai/",
  posts: "https://www.linkedin.com/in/priya-rathor-ai/recent-activity/all/",
  resume:
    "https://drive.google.com/file/d/1TVu_9GYs4mKc7ykEcRaz67CjpTlIMQDW/view?usp=sharing",
};

const gh = (repo) => `https://github.com/Priya-Rathor/${repo}`;
const og = (repo) => `https://opengraph.githubassets.com/1/Priya-Rathor/${repo}`;

export const jobs = [
  {
    when: "Apr 2026 — Present",
    role: "Applied AI Engineer",
    company: "WebBee Global",
    place: "Agra",
    text:
      "I built our internal hiring system from scratch. It reads every resume, scores it against the job with vector search and writes down why, so a recruiter can disagree in seconds. A voice agent runs the first screening call, an auto-scored test covers the technical round, and n8n stitches the steps together. Recruiters now spend about 70% less time on manual work.",
    tech: ["LangChain", "Vector DB", "Speech-to-text", "Text-to-speech", "FastAPI", "n8n"],
  },
  {
    when: "Jan — Mar 2026",
    role: "AI Developer (Freelance)",
    company: "Loop Techno Systems",
    place: "Greater Noida",
    text:
      "Three months on generative video. I trained and fine-tuned GAN and LLM-based models, got large models running on small GPUs with AirLLM, and spent most days running experiments to make the output look better and arrive faster.",
    tech: ["PyTorch", "GANs", "AirLLM", "Fine-tuning"],
  },
  {
    when: "Nov 2024 — Dec 2025",
    role: "Python Developer, GenAI",
    company: "OMR India Outsources",
    place: "Agra",
    text:
      "My first job shipping GenAI to production. I built RAG pipelines that searched large document sets in under a second, plugged GPT and Mistral into live apps, and traced everything in LangSmith so we caught hallucinations before users did. I also ran four LLM APIs on AWS with 99%+ uptime and connected their output to business tools with n8n and Make.com.",
    tech: ["LangGraph", "FAISS", "Weaviate", "LangSmith", "AWS", "Docker", "GitHub Actions"],
  },
];

export const featured = [
  {
    name: "TalkSync",
    repo: "TalkSync-AI",
    text:
      "A Chrome extension that puts live translated captions on top of Google Meet. Captions stream to a FastAPI server over a WebSocket, Gemini translates them, and Google Translate steps in if Gemini is unavailable.",
    tech: ["Chrome extension", "FastAPI", "WebSockets", "Gemini"],
  },
  {
    name: "Smart Hire AI",
    repo: "Smart_Hire_AI",
    text:
      "Upload a stack of resume PDFs, then search them the way you'd ask a colleague. Each resume becomes a structured profile in FAISS, and an LLM ranks the best matches for your question.",
    tech: ["React", "Node", "FastAPI", "Gemini", "FAISS"],
  },
  {
    name: "Business Doctor",
    repo: "AIBusinessDoctors",
    live: "https://businessdoctorclientfrontend.vercel.app/",
    text:
      "An advisor for people starting a business. It talks you through the market, the numbers and the marketing plan, looks things up on the web when it needs to, and remembers where you left off.",
    tech: ["LangGraph", "FastAPI", "Tavily", "Streaming"],
  },
  {
    name: "ChatWithDoc",
    repo: "chatwithDoc",
    live: "https://priya-rathor.github.io/chatwithDoc/",
    text:
      "Ask questions about a PDF or Word file. Answers come with the passages they were built from, so you can check them instead of trusting the model.",
    tech: ["FastAPI", "sentence-transformers", "FAISS", "Gemini"],
  },
  {
    name: "Reddit Persona Analyzer",
    repo: "reddit_persona_analyzer",
    live: "https://priya-rathor.github.io/reddit_persona_analyzer/",
    text:
      "Give it a Reddit username and it reads that person's public posts and comments, then writes a short persona: what they care about, how they talk, how they write.",
    tech: ["Python", "LLM", "Reddit API"],
  },
  {
    name: "NeoCareerAI",
    repo: "NeoCareerAI",
    live: "https://priya-rathor.github.io/NeoCareerAI/",
    text:
      "A career assistant from a GenAI agents hackathon. It helps with your resume, suggests roles and runs mock interviews, with LangGraph sending each request to the right helper.",
    tech: ["LangGraph", "FastAPI", "OpenAI"],
  },
].map((p) => ({ ...p, code: gh(p.repo), image: og(p.repo) }));

// Everything for the archive page, newest first.
export const archive = [
  { year: 2026, name: "TalkSync", made: "Side project", tech: ["FastAPI", "WebSockets", "Gemini"], repo: "TalkSync-AI" },
  { year: 2026, name: "Hiring pipeline", made: "WebBee Global", tech: ["LangChain", "Voice AI", "n8n"], private: true },
  { year: 2026, name: "QRT Studio", made: "Side project", tech: ["LTX-2", "FLUX", "Mistral-7B"], private: true },
  { year: 2026, name: "Multi-agent writer", made: "Side project", tech: ["LangGraph", "Gemini"], repo: "RAG-Multiagent-Project" },
  { year: 2026, name: "PDF Q&A", made: "Side project", tech: ["LangChain", "Chroma", "Gemini"], repo: "RAG-Project" },
  { year: 2026, name: "Voice Assistant", made: "Side project", tech: ["Speech-to-text", "Gemini", "FastAPI"], repo: "Voice-Assistant" },
  { year: 2025, name: "Smart Hire AI", made: "Side project", tech: ["React", "Node", "FAISS"], repo: "Smart_Hire_AI" },
  { year: 2025, name: "Business Doctor", made: "Side project", tech: ["LangGraph", "Tavily"], repo: "AIBusinessDoctors", live: "https://businessdoctorclientfrontend.vercel.app/" },
  { year: 2025, name: "ChatWithDoc", made: "Side project", tech: ["FAISS", "Gemini"], repo: "chatwithDoc", live: "https://priya-rathor.github.io/chatwithDoc/" },
  { year: 2025, name: "NeoCareerAI", made: "Hackathon", tech: ["LangGraph", "OpenAI"], repo: "NeoCareerAI", live: "https://priya-rathor.github.io/NeoCareerAI/" },
  { year: 2025, name: "Reddit Persona Analyzer", made: "Side project", tech: ["Python", "LLM"], repo: "reddit_persona_analyzer", live: "https://priya-rathor.github.io/reddit_persona_analyzer/" },
  { year: 2025, name: "Assessmentor", made: "Side project", tech: ["Express", "MongoDB", "LLM"], repo: "assessmentor_backend", live: "https://assessmentor-frontend.vercel.app/" },
  { year: 2025, name: "Production delay predictor", made: "Side project", tech: ["Python", "ML", "ERPNext"], repo: "production_delay_Model" },
  { year: 2025, name: "Support ticket classifier", made: "Side project", tech: ["NLP", "Gradio"], repo: "CustomerSupportTicketClassifier" },
  { year: 2025, name: "Semantic quote search", made: "Side project", tech: ["sentence-transformers", "RAG"], repo: "SemanticQuoteRetrieverSite" },
  { year: 2025, name: "Review insights", made: "Side project", tech: ["Pandas", "FastAPI", "LLM"], repo: "CustomerReviewSite" },
  { year: 2025, name: "Book recommender", made: "Side project", tech: ["Collaborative filtering", "Flask"], repo: "BookRecommenderSystem", live: "https://bookrecommendersystem-l6s0.onrender.com/" },
  { year: 2025, name: "Warehouse SKU mapper", made: "Side project", tech: ["Python", "SQLite"], repo: "Warehouse-Management-System-Development" },
  { year: 2025, name: "AI cheat sheet creator", made: "Side project", tech: ["React", "Node", "Python"], repo: "AICheatSheetCreator" },
  { year: 2025, name: "Answer grading (AI_INNOV_JAM)", made: "Hackathon", tech: ["GPT", "Gemini", "Groq"], repo: "AI_INNOV_JAM" },
  { year: 2025, name: "Interview question generator", made: "Side project", tech: ["LangChain", "FastAPI"], repo: "InterviewQuesCreatorAPP" },
  { year: 2025, name: "Resume ATS checker", made: "Side project", tech: ["Flask", "Gemini"], repo: "ResumeATS" },
  { year: 2025, name: "Medical chatbot", made: "Side project", tech: ["LangChain", "Pinecone", "Flask"], repo: "Medical-Chatbot" },
  { year: 2025, name: "MCQ generator", made: "Side project", tech: ["LangChain"], repo: "MCQ_project" },
  { year: 2025, name: "CrewAI blog writer", made: "Side project", tech: ["CrewAI"], repo: "crewAI" },
  { year: 2025, name: "Telegram bot", made: "Side project", tech: ["aiogram", "OpenAI"], repo: "TelegramChatbot" },
  { year: 2025, name: "ML notebooks", made: "Notes", tech: ["Python", "Jupyter"], repo: "Machine-learning" },
  { year: 2024, name: "Exam PDF parser", made: "Side project", tech: ["FastAPI", "OpenAI"], repo: "aiPdfParser" },
  { year: 2024, name: "Job portal", made: "Side project", tech: ["MongoDB", "Express", "Node"], repo: "JOB_SEEKING_WEBSITE" },
].map((p) => ({ ...p, code: p.repo ? gh(p.repo) : null }));

export const posts = [
  { title: "ML or DL first? Why I'd still learn the basics before deep learning", tag: "Learning AI" },
  { title: "What a cats vs dogs classifier taught me about CNNs", tag: "Deep learning" },
  { title: "AI demos are easy. Production is a distributed system.", tag: "LLM engineering" },
  { title: "Twelve years of AI breakthroughs, from AlexNet to LoRA", tag: "History" },
];
