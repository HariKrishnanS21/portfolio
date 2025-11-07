"use client";
import { motion } from "framer-motion";
import { Brain, Code2, Database, Cpu, Wrench } from "lucide-react";

export default function Skills() {
  const skills = [
    {
      category: "Programming & Scripting",
      icon: <Code2 className="text-blue-400 w-6 h-6" />,
      items: [
        { name: "Python", level: 95 },
        { name: "JavaScript", level: 65 },
        { name: "SQL", level: 95 },
        { name: "HTML & CSS", level: 80 },
        { name: "c++", level: 80 },
        { name: "Bash", level: 75 }
      ],
    },
    {
      category: "AI / ML & Data",
      icon: <Brain className="text-blue-400 w-6 h-6" />,
      items: [
        { name: "Machine Learning", level: 75 },
        { name: "Data Analysis", level: 88 },
        { name: "Computer Vision", level: 80 },
        { name: "NLP & Chatbots", level: 90 },
        { name: "Generative AI", level: 80 },
        { name: "Deep Learning", level: 78 }
      ],
    },
    {
      category: "Automation & Backend",
      icon: <Cpu className="text-blue-400 w-6 h-6" />,
      items: [
        { name: "RPA", level: 95 },
        { name: "REST APIs", level: 88 },
        { name: "Streamlit / FastAPI", level: 85 },
        { name: "n8n", level: 75 },
      ],
    },
    {
      category: "Database & Cloud",
      icon: <Database className="text-blue-400 w-6 h-6" />,
      items: [
        { name: "SSMS", level: 95 },
        { name: "MySQL", level: 80 },
        { name: "Render", level: 75 },
        { name: "Vector", level: 85 },
      ],
    },
    {
      category: "Frameworks & Tools",
      icon: <Wrench className="text-blue-400 w-6 h-6" />,
      items: [
        { name: "Jupyter", level: 95 },
        { name: "Next JS", level: 80 },
        { name: "Pinecone", level: 85 },
        { name: "Git", level: 88 },
        { name: "VSCode", level: 92 },
        { name: "Linux", level: 70 },
        { name: "LangChain", level: 90 }
      ],
    },
  ];

  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-400 flex items-center gap-3 mb-12"
      >
        ⚙️ Skills & Expertise
      </motion.h2>

      {/* Skill Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/30 transition"
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-4">
              {skillGroup.icon}
              <h3 className="text-xl font-semibold text-white">
                {skillGroup.category}
              </h3>
            </div>

            {/* Skill Bars */}
            <div className="space-y-3">
              {skillGroup.items.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm text-gray-300 mb-1">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.7)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
