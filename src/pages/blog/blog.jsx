import { ReactLenis } from "lenis/react";
import { useTransform, motion, useScroll } from "framer-motion";
import { useRef } from "react";
import PropTypes from "prop-types";

const POSTS = "https://www.linkedin.com/in/priya-rathor-ai/recent-activity/all/";

// Posts I've written on LinkedIn. `quote` is the line shown on the left panel.
const blogs = [
  {
    title: "ML or DL first?",
    quote: "Learn when to use each one, not just the latest trend.",
    description:
      "Traditional ML leans on features people pick by hand; deep learning learns them from raw data. Why I still think beginners should start with ML fundamentals, and where each one actually wins.",
    tag: "#MachineLearning",
    color: "#38bdf8",
  },
  {
    title: "What a cats vs dogs classifier taught me",
    quote: "Deep learning isn't magic. It's pattern learning with data and compute.",
    description:
      "A beginner CNN project that ended up teaching me the important stuff: how convolution and pooling layers learn to see, why my model overfit, and how a bit of flipping, rotation and zoom fixed it.",
    tag: "#DeepLearning",
    color: "#f97316",
  },
  {
    title: "Demos are easy. Production isn't.",
    quote: "LLM apps aren't single models. They're distributed systems built around models.",
    description:
      "Notes on what changes when an LLM app leaves the notebook: orchestration, automated evaluation, LLM-as-a-judge, monitoring loops, and why evaluation is the most underrated part of AI engineering.",
    tag: "#LLMEngineering",
    color: "#a855f7",
  },
  {
    title: "Twelve years of AI, in order",
    quote: "Most breakthroughs look sudden from the outside.",
    description:
      "From AlexNet and Word2Vec to Transformers, GPT-3, diffusion models and LoRA. A quick walk through how the big ideas stacked on top of each other, and why it's not too late to start learning.",
    tag: "#AIHistory",
    color: "#10b981",
  },
];

export default function Blogs() {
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
              Writing
            </h2>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">
              I post on LinkedIn about what I'm learning, mostly the fundamentals people skip when they
              jump straight to LLMs.
            </p>
          </div>
          {blogs.map((blog, i) => {
            const targetScale = 1 - (blogs.length - i) * 0.05;
            return (
              <Card
                key={`b_${i}`}
                i={i}
                quote={blog.quote}
                title={blog.title}
                color={blog.color}
                description={blog.description}
                progress={scrollYProgress}
                range={[i * 0.25, 1]}
                targetScale={targetScale}
                tag={blog.tag}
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
  quote,
  color,
  progress,
  range,
  targetScale,
  tag,
}) {
  const container = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="min-h-[120vh] flex items-center justify-center sticky top-0 project-container pt-10"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className="relative -top-[15%] h-auto w-[95%] md:w-[90%] lg:w-[85%] xl:w-[75%] origin-top border border-gray-700 hover:shadow-2xl hover:border-white/10 transition-all duration-500 rounded-2xl overflow-hidden project-card"
        whileHover={{
          y: -8,
          transition: { duration: 0.3 },
        }}
      >
        <div className="w-full flex flex-col md:flex-row bg-zinc-900 rounded-2xl overflow-hidden shadow-xl">
          <div className="w-full md:w-[55%] h-[300px] md:h-[460px] lg:h-[500px] relative overflow-hidden">
            <div
              className="w-full h-full flex items-center p-10 md:p-14"
              style={{ background: `radial-gradient(circle at 30% 20%, ${color}55, transparent 60%), #0b1120` }}
            >
              <p className="text-2xl md:text-4xl font-semibold leading-snug text-white/90">
                &ldquo;{quote}&rdquo;
              </p>
            </div>
            <motion.div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, transparent, ${color}33)`,
                mixBlendMode: "overlay",
              }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.4 }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium">
              Post {i + 1}
            </div>
            <div className="absolute bottom-4 right-4 bg-black/70 text-white px-4 py-1 rounded-full text-xs font-medium">
              {tag}
            </div>
          </div>

          <div className="w-full md:w-[45%] p-8 md:p-10 lg:p-14 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                <div className="h-[1px] w-16 bg-gray-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {title}
              </h2>
              <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-md">
                {description}
              </p>
            </div>

            <div className="mt-6 pt-4">
              <div className="w-full h-[1px] bg-gray-800 mb-4" />
              <motion.a
                href={POSTS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm md:text-base font-medium"
                style={{ color }}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Read it on LinkedIn
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg>
              </motion.a>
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
  quote: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  progress: PropTypes.object.isRequired,
  range: PropTypes.array.isRequired,
  targetScale: PropTypes.number.isRequired,
  tag: PropTypes.string.isRequired,
};
