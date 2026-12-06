import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import "./assets/css/index.css";
import Header from "./pages/Header/Header";
import Hero from "./pages/Hero/Hero";

// Every page except the home page loads only when someone opens it,
// so the first visit downloads a lot less JavaScript.
const Skills = lazy(() => import("./pages/Skills/Skills"));
const Experience = lazy(() => import("./pages/Experience/Experience"));
const Education = lazy(() => import("./pages/Education/Education"));
const Projects = lazy(() => import("./pages/Projects/Projects"));
const Blog = lazy(() => import("./pages/blog/blog"));
const Contact = lazy(() => import("./pages/Contact/Contact"));

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#04081A] flex items-center justify-center">
      <div className="h-8 w-8 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/education" element={<Education />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Hero />} />
        </Routes>
      </Suspense>
    </>
  );
}
