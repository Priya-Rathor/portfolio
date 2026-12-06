import "./assets/css/index.css";
import Nav from "./site/Nav";
import Hero from "./site/Hero";
import Work from "./site/Work";
import Projects from "./site/Projects";
import Experience from "./site/Experience";
import About from "./site/About";
import Contact from "./site/Contact";
import Footer from "./site/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
