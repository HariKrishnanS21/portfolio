"use client";
import Home from "./home";
import Experience from "./experience";
import Projects from "./project";
import Education from "./education";
import Skills from "./skills";
import Certifications from "./certifications";
import Navbar from "./navbar";
import ChatbotWidget from "./chatbot";


export default function Main() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <section id="home" className="pt-24">
        <Home />
      </section>
      <section id="experience" className="pt-24">
        <Experience />
      </section>
      <section id="projects" className="pt-24">
        <Projects />
      </section>
      <section id="education" className="pt-24">
        <Education />
      </section>
      <section id="skills" className="pt-24">
        <Skills />
      </section>
      <section id="certifications" className="pt-24">
        <Certifications />
      </section>
      <ChatbotWidget/>
    </main>
  );
}