import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Rocket, ArrowRight, FileText, Mouse, ChevronDown, Wand2, Code2, Lightbulb } from "lucide-react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "@/assets/css/tomorrow.css";
import Meteors from "@/components/ui/meteors";
import PortfolioPage from "@/pages/About/About";
import SparklesText from "@/components/ui/sparkles-text";
import { FlipWords } from "@/components/ui/flip-words";

const GridBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_0%,black)]">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" className="absolute inset-0">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="none" stroke="white" strokeWidth="0.5" className="opacity-40 animate-gridPulse" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  );
};

export default function Hero() {
  const words = [
    "GenAI Engineer",
    "RAG pipelines & AI agents",
    "Voice agents that run real calls",
    "AI/ML solutions consultant"
  ];

  const [code] = useState(`
const priya = {
    role: 'Applied AI Engineer @ Webbee',
    basedIn: 'Agra, India',
    builds: ['RAG pipelines', 'AI agents', 'voice agents'],
    stack: [
        'Python', 'LangChain', 'LangGraph', 'MCP',
        'FastAPI', 'FAISS', 'Qdrant', 'AWS', 'n8n'
    ],
    wins: {
        recruiterWork: '-70%',
        uptime: '99%+ across 4 LLM services',
        vram: '-35% on QRT Studio'
    },
    openTo: ['full-time', 'freelance', 'contract'],
    yearsInProduction: 2
};
  `);

  useEffect(() => {
    Prism.highlightAll();
    const style = document.createElement("style");
    style.textContent = `
      @keyframes gridPulse {
        0%, 100% { opacity: 0.1; }
        50% { opacity: 0.3; }
      }
      @keyframes dotPulse {
        0%, 100% { opacity: 0.2; transform: scale(0.8); }
        50% { opacity: 0.5; transform: scale(1.2); }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, [code]);

  return (
    <>
      <main className="bg-[#020617] text-white min-h-screen relative">
        <section
          className="hero min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8 py-10 md:py-16 lg:py-0 hero-section-padding"
        >
          <div className="absolute inset-0"></div>
          <GridBackground />
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Meteors number={10} />
          </div>
          <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 relative z-10 pt-24 pb-16 md:pt-32 lg:pt-36 lg:pb-24">
            <div className="w-full lg:w-1/2 mb-12 lg:mb-0 relative">
              <div className="absolute hidden lg:-top-20 lg:-left-20 lg:block w-48 h-48 lg:w-64 lg:h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
              <div className="absolute hidden lg:block lg:top-40 lg:-right-20 w-48 h-48 lg:w-64 lg:h-64 bg-teal-500/10 rounded-full blur-3xl"></div>
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 mb-6 sm:mb-8">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                <span className="text-gray-300 text-xs sm:text-sm font-medium">
                  Open to full-time and freelance work
                </span>
              </div>
              <div className="relative mb-6 sm:mb-8">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
                  <SparklesText text="Hello" />
                  <span className="relative inline-block">
                    I&apos;m
                    <span className="typing-effect gradient-text"> Priya Rathor</span>
                  </span>
                </h1>
                <div className="absolute -z-10 top-1/2 -translate-y-1/2 left-1/4 w-24 sm:w-32 h-24 sm:h-32 bg-blue-500/20 rounded-full blur-2xl animate-pulse"></div>
              </div>
              <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500/10 to-teal-500/10 border border-blue-500/20 mb-6 sm:mb-8 backdrop-blur-sm">
                <Rocket className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                <span>
                  <FlipWords className="text-lg sm:text-xl text-blue-400 font-medium" words={words} />
                </span>
              </div>
              <div className="relative mb-8 sm:mb-12 max-w-xl">
                <p className="text-base sm:text-xl text-gray-300/90 leading-relaxed">
                  I build AI that takes boring work off people's plates. At Webbee I built our
                  hiring pipeline end to end, and before that I ran RAG services on AWS at OMR India.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <Link to="/projects" className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-teal-400 p-0.5 rounded-xl transition-all duration-300 hover:scale-105">
                  <span className="block w-full px-6 sm:px-8 py-3 sm:py-4 rounded-[11px] bg-gray-900">
                    <span className="relative flex items-center justify-center gap-2 text-white font-medium">
                      <span>See my projects</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
                <a href="https://drive.google.com/file/d/1TVu_9GYs4mKc7ykEcRaz67CjpTlIMQDW/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center justify-center gap-3 p-0.5 rounded-xl bg-gradient-to-r from-gray-800 to-gray-700">
                  <span className="block w-full px-6 sm:px-8 py-3 sm:py-4 rounded-[11px] bg-gray-900 border border-gray-700/50">
                    <span className="relative flex items-center justify-center gap-2 text-gray-300 font-medium group-hover:text-white">
                      <span>Get Resume</span>
                      <FileText className="w-4 h-4" />
                    </span>
                  </span>
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
                {[
                  ["70%", "less recruiter busywork"],
                  ["80%", "faster video content"],
                  ["99%+", "uptime, 4 LLM services"],
                  ["<1s", "retrieval on big corpora"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-xl border border-gray-700/60 bg-gray-900/50 px-3 py-3">
                    <dt className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-300 bg-clip-text text-transparent">{value}</dt>
                    <dd className="mt-1 text-xs text-gray-400 leading-snug">{label}</dd>
                  </div>
                ))}
              </dl>
              <div className="hidden lg:block absolute left-[5.5rem] top-[2.3rem] animate-float-slow">
                <div className="px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                  <span className="inline-flex items-center gap-1.5"><Wand2 className="w-4 h-4" /> RAG</span>
                </div>
              </div>
              <div className="hidden lg:block absolute right-10 top-20 animate-float">
                <div className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <span className="inline-flex items-center gap-1.5"><Code2 className="w-4 h-4" /> Agents</span>
                </div>
              </div>
              <div className="hidden lg:block absolute top-[17rem] left-[70%] transform -translate-x-1/2 animate-float">
                <div className="px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <span className="inline-flex items-center gap-1.5"><Lightbulb className="w-4 h-4" /> Voice AI</span>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="gradient-border">
                <div className="code-window bg-[#091121]">
                  <div className="window-header">
                    <div className="window-dot bg-red-500"></div>
                    <div className="window-dot bg-yellow-500"></div>
                    <div className="window-dot bg-green-500"></div>
                    <span className="ml-2 text-sm text-gray-400 flex items-center gap-2">
                      <Code2 className="w-4 h-4" /> priya.js
                    </span>
                  </div>
                  <pre className="language-javascript">
                    <code className="language-javascript">{code}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>
        <a href="#about" className="hidden lg:flex absolute top-[calc(100vh-5rem)] left-1/2 transform -translate-x-1/2 animate-bounce flex-col items-center gap-2">
          <span className="text-gray-400 text-sm flex items-center gap-2">
            <Mouse className="w-4 h-4 text-blue-400" />
            About me
          </span>
          <ChevronDown className="w-5 h-5 text-blue-400" />
        </a>
        <PortfolioPage />
      </main>
    </>
  );
}
