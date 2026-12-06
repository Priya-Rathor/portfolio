import { ReactLenis } from "lenis/react";
import { useTransform, motion, useScroll } from "framer-motion";
import { useRef } from "react";
import PropTypes from "prop-types";

const projects = [
  {
    title: "Webbee Recruitment Process",
    description:
      "Our hiring team used to spend days reading resumes and chasing candidates. I replaced that with one automated pipeline, from job posting to final handover. An LLM scores every applicant against the role using a vector database and writes down why, a voice agent (speech-to-text, LLM, text-to-speech) runs the screening call, and an auto-scored test covers the technical round. n8n and webhooks tie it together, and recruiters now do about 70% less by hand.",
    link: "/projects/recruitment.svg",
    color: "#2dd4bf",
    tag: "Internal tool at Webbee",
  },
  {
    title: "QRT Studio",
    description:
      "Type one line and get a storyboard, then a video. A self-hosted Mistral-7B (run with llama.cpp and tuned with LoRA) turns a rough idea into a shot-by-shot script, and LTX-2 and FLUX render the video and stills behind FastAPI services. Getting it to run well on RunPod meant quantization, CPU offloading and bfloat16, which cut VRAM use by about 35%. Content that used to take hours now takes roughly 80% less time.",
    link: "/projects/qrt-studio.svg",
    color: "#e879f9",
    tag: "Side project · not public yet",
  },
  {
    title: "Business Doctor",
    description:
      "A business advisor agent for people starting out. It talks you through market positioning, financial planning, operations and competitors, using LangGraph agents and Graph RAG over FAISS, ChromaDB and Neo4j so its answers stay grounded. The model is fine-tuned and runs locally, with FastAPI services on AWS SageMaker, PostgreSQL, MongoDB and Redis underneath, and LangSmith watching every run.",
    link: "https://i.postimg.cc/J7T03c99/Screenshot-2025-07-02-134909.png",
    color: "#5196fd",
    githubLink: "https://github.com/Priya-Rathor/AIBusinessDoctors",
    liveLink: "https://businessdoctorclientfrontend.vercel.app/",
  },
  {
    title: "TalkSync",
    description:
      "A Chrome extension that puts live translated captions on top of Google Meet, so people who don't share a language can still follow the call. Captions stream to a FastAPI server over a WebSocket, Gemini translates them, and Google Translate takes over if Gemini is down.",
    link: "/projects/talksync.svg",
    color: "#22d3ee",
    githubLink: "https://github.com/Priya-Rathor/TalkSync-AI",
  },
  {
    title: "Smart Hire AI",
    description:
      "Upload a pile of resume PDFs, then search them the way you'd ask a colleague: \"React developers with two years and a CS degree\". Every resume becomes a structured profile in FAISS, and an LLM ranks the best matches. React and Node on the front, a FastAPI service with Gemini doing the AI work.",
    link: "/projects/smart-hire.svg",
    color: "#a78bfa",
    githubLink: "https://github.com/Priya-Rathor/Smart_Hire_AI",
  },
  {
    title: "Reddit Persona Analyzer",
    description:
      "Give it a Reddit username and it reads that person's public posts and comments, then writes up a persona: recurring interests, tone, writing style and overall sentiment. Handy for UX research, and a little unsettling to try on yourself.",
    link: "https://i.postimg.cc/N0NMDjsh/Screenshot-17.png",
    color: "#f97316",
    githubLink: "https://github.com/Priya-Rathor/reddit_persona_analyzer",
    liveLink: "https://priya-rathor.github.io/reddit_persona_analyzer/",
  },
  {
    title: "ChatWithDoc",
    description:
      "Upload a PDF or Word file and ask it questions. It splits the document into chunks, finds the relevant ones with sentence-transformers and FAISS, and Gemini writes the answer along with the passages it used, so you can check it instead of trusting the model.",
    link: "https://i.postimg.cc/rshsnyCR/Screenshot-18.png",
    color: "#10b981",
    githubLink: "https://github.com/Priya-Rathor/chatwithDoc",
    liveLink: "https://priya-rathor.github.io/chatwithDoc/",
  },
  {
    title: "NeoCareerAI",
    description:
      "A career assistant I built for a GenAI agents hackathon. It helps you write a resume, look for jobs, pick interview topics and run mock interviews, with LangGraph sending each request to the right helper.",
    link: "https://i.postimg.cc/3rpHtx1s/Screenshot-19.png",
    color: "#5196fd",
    githubLink: "https://github.com/Priya-Rathor/NeoCareerAI",
    liveLink: "https://priya-rathor.github.io/NeoCareerAI/",
  },
  {
    title: "AI_INNOV_JAM",
    description:
      "A FastAPI backend that grades student answers against a model answer using GPT, Gemini and Groq, so you can compare how each model scores the same response. It returns a score and one line of feedback, and can pull question-answer pairs out of raw text.",
    link: "https://i.postimg.cc/fWXts0FF/Screenshot-2025-01-17-103016.png",
    color: "#a855f7",
    githubLink: "https://github.com/Priya-Rathor/AI_INNOV_JAM",
    liveLink: "https://assessmentor-frontend.vercel.app/",
  },
  {
    title: "Onscreen Marketing System",
    description:
      "An answer-grading API for online assessments. It compares a student's answer with the suggested one using Gemini plus SBERT and MiniLM similarity scores, then returns a score with short feedback. Built with FastAPI.",
    link: "https://i.postimg.cc/xT60Vf0h/Screenshot-2025-07-02-140532.png",
    color: "#5196fd",
    githubLink: "https://github.com/Priya-Rathor/Onscreen-Marketing-System",
    liveLink: "https://is10live.com/",
  },
  {
    title: "Book Recommender System",
    description:
      "Book recommendations using collaborative filtering on the Book-Crossing ratings data, plus a list of the most popular titles. Served through a small Flask app. It's on Render's free plan, so the first load can take a minute.",
    link: "https://i.postimg.cc/QdgLx3xs/Screenshot-2025-07-28-112117.png",
    color: "#eab308",
    githubLink: "https://github.com/Priya-Rathor/BookRecommenderSystem",
    liveLink: "https://bookrecommendersystem-l6s0.onrender.com/",
  },
];

export default function Projects() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });


  return (
    <ReactLenis root>
      <main className="bg-black" ref={container}>
        <section className="text-white w-full bg-slate-950">
          <div className="pt-32 pb-4 text-center px-6">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
              Things I've built
            </h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">
              Side projects, hackathons and late nights. Scroll through the ones I'm proudest of.
              Everything else is on{" "}
              <a href="https://github.com/Priya-Rathor" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">GitHub</a>.
            </p>
          </div>
          {projects.map((project, i) => {
            const targetScale = 1 - (projects.length - i) * 0.05;
            return (
              <Card
                key={`p_${i}`}
                i={i}
                url={project.link}
                title={project.title}
                color={project.color}
                description={project.description}
                progress={scrollYProgress}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
                githubLink={project.githubLink}
                liveLink={project.liveLink}
                tag={project.tag}
              />
            );
          })}
        </section>
      </main>
    </ReactLenis>
  );
}

function Card({
  i,
  title,
  description,
  url,
  color,
  progress,
  range,
  targetScale,
  githubLink,
  liveLink,
  tag,
}) {
  const container = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0 project-container"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className="relative -top-[25%] h-auto w-[90%] md:w-[85%] lg:w-[75%] xl:w-[65%] origin-top project-card"
        whileHover={{
          y: -8,
          transition: { duration: 0.3 },
        }}
      >
        <div className="w-full flex flex-col md:flex-row bg-zinc-900 rounded-2xl overflow-hidden shadow-xl">
          <div className="w-full md:w-[55%] h-[250px] md:h-[400px] lg:h-[450px] relative overflow-hidden">
            <motion.img
              src={url}
              alt={`${title} screenshot`}
              loading="lazy"
              className="w-full h-full object-cover object-top bg-zinc-800"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
            <motion.div
              className="absolute inset-0"
              style={{ backgroundColor: color, mixBlendMode: "overlay" }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.3 }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-black/50 backdrop-blur-md text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium">
              Project {i + 1}
            </div>
          </div>

          <div className="w-full md:w-[45%] p-6 md:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div
                  className="w-2 h-2 md:w-3 md:h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <div className="h-[1px] w-12 md:w-20 bg-gray-600" />
              </div>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2 md:mb-4">
                {title}
              </h2>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed line-clamp-4 md:line-clamp-none max-w-md">
                {description}
              </p>
            </div>

            <div className="mt-4 md:mt-auto pt-4">
              <div className="w-full h-[1px] bg-gray-800 mb-4 md:mb-6" />
              <div className="flex items-center gap-4">
                {tag && (
                  <span className="text-xs md:text-sm font-medium px-3 py-1 rounded-full bg-white/5 text-gray-300">
                    {tag}
                  </span>
                )}
                {githubLink && (
                <motion.a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                  <span className="text-xs md:text-sm font-medium" style={{ color }}>
                    Code
                  </span>
                </motion.a>
                )}

                {liveLink && (
                <motion.a
                  href={liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                  <span className="text-xs md:text-sm font-medium" style={{ color }}>
                    Live
                  </span>
                </motion.a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

Card.propTypes = {
  i: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  progress: PropTypes.object.isRequired,
  range: PropTypes.array.isRequired,
  targetScale: PropTypes.number.isRequired,
  githubLink: PropTypes.string,
  tag: PropTypes.string,
  liveLink: PropTypes.string,
};
