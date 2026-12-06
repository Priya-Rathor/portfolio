import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import IconCloudDemo from "@/components/globe";
import { Code2, Database, Cpu, Cloud, MonitorSmartphone } from "lucide-react";
import {
  FaPython,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaLinux,
  FaFigma,
  FaMicrosoft,
} from "react-icons/fa";
import {
  SiFastapi,
  SiMongodb,
  SiOpenai,
  SiLangchain,
  SiTailwindcss,
  SiVercel,
  SiPostgresql,
  SiHuggingface,
  SiHeroku,
  SiJupyter,
  SiHtml5,
  SiCss3,
  SiReact,
  SiAnthropic,
  SiGooglegemini,
  SiRedis,
  SiN8N,
  SiZoho,
} from "react-icons/si";
import { BsStars } from "react-icons/bs";
import { GiArtificialHive } from "react-icons/gi";
import { TbBrain } from "react-icons/tb";
import { MdOutlineSchema } from "react-icons/md";
import { BiNetworkChart } from "react-icons/bi";

const SkillCard = ({ icon: Icon, title, skills, color, note, wide }) => (
  <Card className={`${wide ? "md:col-span-2 lg:col-span-3" : ""} group relative overflow-hidden bg-gray-900/80 border-gray-700 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20`}>
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(100,100,255,0.1)] to-transparent group-hover:via-[rgba(100,100,255,0.2)] animate-shimmer"></div>
    <CardContent className="p-6 relative z-10">
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`p-3 rounded-xl bg-gray-800/50 ${color} group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          {title}
        </h3>
      </div>
      {note && <p className="-mt-2 mb-5 text-sm text-gray-400 max-w-3xl">{note}</p>}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge
            key={index}
            variant="outline"
            className="group/badge relative bg-gray-800/50 hover:bg-gray-700/80 text-gray-100 border-gray-600 flex items-center gap-2 py-2 px-3 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span className="transform group-hover/badge:scale-110 transition-transform duration-300">
              {skill.icon}
            </span>
            <span className="font-medium">{skill.name}</span>
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
);

const SkillsSection = () => {
  const skillCategories = [
    {
      icon: GiArtificialHive,
      title: "LLMs & GenAI",
      color: "text-yellow-400",
      skills: [
        { name: "OpenAI GPT", icon: <SiOpenai className="w-4 h-4 text-green-300" /> },
        { name: "Claude API", icon: <SiAnthropic className="w-4 h-4 text-orange-300" /> },
        { name: "Gemini", icon: <SiGooglegemini className="w-4 h-4 text-blue-300" /> },
        { name: "Mistral-7B", icon: <TbBrain className="w-4 h-4 text-amber-300" /> },
        { name: "Llama / llama.cpp", icon: <TbBrain className="w-4 h-4 text-pink-400" /> },
        { name: "Hugging Face", icon: <SiHuggingface className="w-4 h-4 text-yellow-300" /> },
        { name: "LoRA / PEFT", icon: <BsStars className="w-4 h-4 text-purple-300" /> },
        { name: "Prompt engineering", icon: <BsStars className="w-4 h-4 text-cyan-300" /> },
      ],
    },
    {
      icon: BiNetworkChart,
      title: "Agents & RAG",
      color: "text-purple-400",
      skills: [
        { name: "LangChain", icon: <SiLangchain className="w-4 h-4 text-white" /> },
        { name: "LangGraph", icon: <BsStars className="w-4 h-4 text-purple-400" /> },
        { name: "MCP servers & clients", icon: <BiNetworkChart className="w-4 h-4 text-teal-300" /> },
        { name: "LlamaIndex", icon: <GiArtificialHive className="w-4 h-4 text-pink-300" /> },
        { name: "Graph RAG", icon: <BiNetworkChart className="w-4 h-4 text-blue-300" /> },
        { name: "Tool calling", icon: <BsStars className="w-4 h-4 text-amber-300" /> },
        { name: "Human-in-the-loop", icon: <TbBrain className="w-4 h-4 text-lime-300" /> },
      ],
    },
    {
      icon: Database,
      title: "Vector & data stores",
      color: "text-green-400",
      skills: [
        { name: "FAISS", icon: <MdOutlineSchema className="w-4 h-4 text-sky-300" /> },
        { name: "Pinecone", icon: <MdOutlineSchema className="w-4 h-4 text-emerald-300" /> },
        { name: "ChromaDB", icon: <MdOutlineSchema className="w-4 h-4 text-orange-300" /> },
        { name: "Weaviate", icon: <MdOutlineSchema className="w-4 h-4 text-lime-300" /> },
        { name: "Qdrant / Milvus", icon: <MdOutlineSchema className="w-4 h-4 text-rose-300" /> },
        { name: "Neo4j", icon: <MdOutlineSchema className="w-4 h-4 text-blue-300" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="w-4 h-4 text-blue-300" /> },
        { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-[#47A248]" /> },
        { name: "Redis", icon: <SiRedis className="w-4 h-4 text-red-400" /> },
      ],
    },
    {
      icon: Code2,
      title: "Backend & evaluation",
      color: "text-blue-400",
      skills: [
        { name: "Python", icon: <FaPython className="w-4 h-4 text-[#3776AB]" /> },
        { name: "FastAPI", icon: <SiFastapi className="w-4 h-4 text-teal-300" /> },
        { name: "Async & streaming APIs", icon: <BsStars className="w-4 h-4 text-cyan-300" /> },
        { name: "LangSmith", icon: <BsStars className="w-4 h-4 text-teal-300" /> },
        { name: "Hallucination checks", icon: <TbBrain className="w-4 h-4 text-pink-300" /> },
        { name: "React (when needed)", icon: <SiReact className="w-4 h-4 text-[#61DAFB]" /> },
      ],
    },
    {
      icon: Cloud,
      title: "MLOps & cloud",
      color: "text-orange-400",
      skills: [
        { name: "AWS EC2 / S3 / RDS", icon: <FaAws className="w-4 h-4 text-[#FF9900]" /> },
        { name: "SageMaker", icon: <FaAws className="w-4 h-4 text-yellow-300" /> },
        { name: "Docker", icon: <FaDocker className="w-4 h-4 text-[#2496ED]" /> },
        { name: "GitHub Actions", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
        { name: "RunPod / CUDA", icon: <Cpu className="w-4 h-4 text-green-300" /> },
        { name: "Quantization", icon: <Cpu className="w-4 h-4 text-purple-300" /> },
        { name: "Linux", icon: <FaLinux className="w-4 h-4 text-[#FCC624]" /> },
      ],
    },
    {
      icon: MonitorSmartphone,
      title: "Voice & generative media",
      color: "text-pink-400",
      skills: [
        { name: "Speech-to-text", icon: <TbBrain className="w-4 h-4 text-rose-300" /> },
        { name: "Text-to-speech", icon: <TbBrain className="w-4 h-4 text-sky-300" /> },
        { name: "Voice agents", icon: <GiArtificialHive className="w-4 h-4 text-amber-300" /> },
        { name: "LTX-2 / FLUX", icon: <BsStars className="w-4 h-4 text-fuchsia-300" /> },
        { name: "Telephony & call scheduling", icon: <MonitorSmartphone className="w-4 h-4 text-emerald-300" /> },
        { name: "Transcript analysis", icon: <TbBrain className="w-4 h-4 text-indigo-300" /> },
      ],
    },
    {
      icon: BiNetworkChart,
      title: "Workflow automation",
      color: "text-emerald-400",
      wide: true,
      note:
        "I build new flows and clean up the ones teams already depend on: finding the steps that break, cutting manual hand-offs, and adding AI where it actually saves time.",
      skills: [
        { name: "n8n", icon: <SiN8N className="w-4 h-4 text-orange-300" /> },
        { name: "Make.com", icon: <BiNetworkChart className="w-4 h-4 text-violet-300" /> },
        { name: "Monday.com", icon: <MdOutlineSchema className="w-4 h-4 text-pink-300" /> },
        { name: "Zoho Recruit", icon: <SiZoho className="w-4 h-4 text-red-400" /> },
        { name: "Zoho CRM", icon: <SiZoho className="w-4 h-4 text-yellow-300" /> },
        { name: "Zoho Flow & Creator", icon: <SiZoho className="w-4 h-4 text-blue-300" /> },
        { name: "Zoho Desk, Projects & more", icon: <SiZoho className="w-4 h-4 text-green-300" /> },
        { name: "Microsoft Power Automate", icon: <FaMicrosoft className="w-4 h-4 text-sky-300" /> },
        { name: "Power Apps & Power Platform", icon: <FaMicrosoft className="w-4 h-4 text-purple-300" /> },
        { name: "Webhooks & APIs", icon: <BiNetworkChart className="w-4 h-4 text-gray-300" /> },
        { name: "RPA / process automation", icon: <Cpu className="w-4 h-4 text-teal-300" /> },
      ],
    },
  ];

  return (
    <main className="pt-14 lg:pt-0 text-white min-h-screen bg-[#04081A] relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      <section className="container mx-auto px-4 py-11 relative z-10">
        <div className="flex justify-center items-center">
          <IconCloudDemo />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              color={category.color}
              note={category.note}
              wide={category.wide}
            />
          ))}
        </div>
      </section>
      <style>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .bg-grid-pattern {
          background-image: linear-gradient(
              to right,
              rgba(100, 100, 255, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(100, 100, 255, 0.1) 1px,
              transparent 1px
            );
          background-size: 30px 30px;
        }
      `}</style>
    </main>
  );
};

export default SkillsSection;
