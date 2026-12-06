import { Github, Linkedin, Mail } from "lucide-react";

export default function About() {
  return (
    <>
      <section id="about" className="py-16 md:py-32 text-white bg-[#04081A] scroll-mt-20">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
          <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white">
            A bit about me
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            <div className="relative mb-6 sm:mb-0">
              <div className="bg-linear-to-b aspect-76/59 relative rounded-2xl p-px from-zinc-300 to-transparent">
                <img
                  src="https://i.postimg.cc/vmtpQnBt/Screenshot-2025-07-04-134935.png"
                  className="rounded-[15px] shadow block"
                  alt="Priya Rathor"
                  loading="lazy"
                  width={1207}
                  height={929}
                />
              </div>
            </div>

            <div className="relative space-y-4 text-gray-300 leading-relaxed">
              <p>
                Hi, I'm <span className="font-semibold text-white">Priya</span>. I'm a GenAI engineer
                in Agra, and for the last two years I've been building RAG pipelines, AI agents and
                voice bots that real teams use every day.
              </p>
              <p>
                At <span className="text-white">WebBee Global</span> I built our hiring system from
                scratch. It scores every resume against the job and writes down why, a voice agent
                runs the first screening call, and an auto-scored test covers the technical round.
                Our recruiters now do about <span className="text-white">70% less</span> by hand.
              </p>
              <p>
                Before that I spent a year at <span className="text-white">OMR India</span> building
                RAG pipelines and keeping four LLM services running on AWS, and a few months
                freelancing on generative video. I studied maths before computers, which is probably
                why I still enjoy problems with a right answer.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-blue-500/60 pl-4">
                  <p className="text-white">
                    The best message I get is "we have a process that eats four hours a day. Can AI help?"
                  </p>
                  <div className="mt-6 space-y-3">
                    <cite className="block font-medium not-italic text-white">
                      Priya Rathor · GenAI Engineer
                    </cite>
                    <div className="flex items-center gap-4 text-gray-400">
                      <a href="https://github.com/Priya-Rathor" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                      <a href="https://www.linkedin.com/in/priya-rathor-ai/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                      <a href="mailto:rathorpriya1718@gmail.com" aria-label="Email" className="hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
