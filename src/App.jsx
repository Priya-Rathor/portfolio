import "./assets/css/index.css";
import Spotlight from "./sections/Spotlight";
import Sidebar from "./sections/Sidebar";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Writing from "./sections/Writing";
import Footer from "./sections/Footer";
import Archive from "./sections/Archive";

export default function App() {
  const isArchive = window.location.pathname.replace(/\/+$/, "") === "/archive";

  return (
    <div className="relative">
      <Spotlight />
      {isArchive ? (
        <Archive />
      ) : (
        <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
          <a
            href="#content"
            className="absolute left-0 top-0 block -translate-x-full rounded bg-accent px-4 py-3 text-sm font-bold uppercase tracking-widest text-navy focus-visible:translate-x-0"
          >
            Skip to content
          </a>
          <div className="lg:flex lg:justify-between lg:gap-4">
            <Sidebar />
            <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
              <About />
              <Experience />
              <Projects />
              <Writing />
              <Footer />
            </main>
          </div>
        </div>
      )}
    </div>
  );
}
