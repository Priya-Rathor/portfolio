import Section from "./Section";

const A = ({ href, children }) => (
  <a className="font-medium text-ink hover:text-accent focus-visible:text-accent" href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

export default function About() {
  return (
    <Section id="about" label="About">
      <div className="space-y-4">
        <p>
          I like building the kind of AI that quietly takes work off someone's desk. Not the demo
          that impresses a room once, but the tool a team opens every morning and would miss if it
          broke.
        </p>
        <p>
          Right now I'm an Applied AI Engineer at <span className="font-medium text-ink">WebBee Global</span>,
          where I built our hiring system end to end. It reads every resume, scores it against the
          job and explains its reasoning, calls candidates for a first screening with a voice agent,
          and sends out the technical test. Our recruiters now do about{" "}
          <span className="font-medium text-ink">70% less</span> of that work by hand.
        </p>
        <p>
          Before that I spent a year at <span className="font-medium text-ink">OMR India</span> building RAG
          pipelines and keeping four LLM services running on AWS, and a few months freelancing on
          generative video. I studied maths before I studied computers, which is probably why I still
          enjoy problems that have a right answer.
        </p>
        <p>
          Outside work I'm usually trying an agent framework I don't strictly need, writing about ML
          basics on <A href="https://www.linkedin.com/in/priya-rathor-ai/recent-activity/all/">LinkedIn</A>, or
          making another cup of chai.
        </p>
      </div>
    </Section>
  );
}
