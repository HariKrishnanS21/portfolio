"use client";
import { motion } from "framer-motion";
import { Code } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "AI ChatBot - SQL DB Communicator",
      description:
        "Built a LangChain + LLaMA3-powered AI assistant for natural language interaction with MySQL logistics database. Developed desktop GUI in Tkinter with depot-specific authentication. Automated context-aware SQL query generation.",
      tech: ["Python", "Ollama", "Langchain", "MySQL","TKinter"],
      link: "https://github.com/HariKrishnanS21/AI_Projects_ChatBot",
    },
    {
      title: "Custom RAG Pipeline using scraped data",
      description:
        "Developed a custom RAG pipeline integrating Sentence Transformers, Pinecone vector DB, and LLMs for efficient document search. Implemented chunking + embedding optimization for accurate retrieval of large documents. Designed a Streamlit interface for interactive querying and response visualization. Deployed in Render (cloud based).",
      tech: ["Python", "LangChain", "RAG", "Gemini API","Pinecone","Playwright","web scraping","sentence transformers", "FastAPI"],
      link: "https://github.com/HariKrishnanS21/VectorRAG",
    },
    {
      title: "Personal Portfolio",
      description:
        "Apersonal portfolio made up of NextJS and python showing details of experience, education, projects, certifications and skills.",
      tech: ["Next JS", "Tailwind CSS", "Python", "RAG", "Gemini API", "Sentence transformers", "FastAPI"],
      link: "",
    },
  ];

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-400 flex items-center gap-3 mb-12"
      >
        <Code className="text-blue-500" /> Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((proj, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-900/50 border border-gray-800 hover:border-blue-500 rounded-2xl p-6 transition shadow-lg shadow-blue-500/10 hover:shadow-blue-500/30"
          >
            <h3 className="text-xl font-semibold text-white mb-2">
              {proj.title}
            </h3>
            <p className="text-gray-400 mb-4">{proj.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {proj.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30"
                >
                  {t}
                </span>
              ))}
            </div>

          {proj.link &&(
            <motion.a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 text-sm font-semibold transition"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut"}}
            >
              View Project →
            </motion.a>
          )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
