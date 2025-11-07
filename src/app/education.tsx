"use client";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "Bachelor of Engineering in Aeronautical Engineering",
      institution: "APJ Abdul Kalam Technological University Kerala",
      year: "2017 - 2021",
      details:
        "Focused on Aircraft structures and Dynamics, Fluid mechanics, MOS, TD, computational systems, control theory, and simulation. Developed strong analytical and mathematical foundations that support AI and automation problem-solving.",
    },
    {
      degree: "Computer Science",
      institution: "State Board of Higher Secondary Education",
      year: "2015 - 2017",
      details:
        "Gained foundational programming and algorithmic knowledge through PHP, HTML, SQL, C++, and mathematics, which built the base for AI and software development.",
    }
  ];

  return (
    <section id="education" className="max-w-6xl mx-auto px-6 py-20">
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-400 flex items-center gap-3 mb-12"
      >
        <GraduationCap className="text-blue-500" /> Education
      </motion.h2>

      {/* Timeline */}
      <div className="relative border-l border-blue-500/30 pl-8 space-y-12">
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="relative"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[1.1rem] top-2 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_10px_2px_rgba(59,130,246,0.6)]"></div>

            {/* Content */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/30 transition">
              <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
              <p className="text-blue-400 text-sm mb-2">
                {edu.institution} • {edu.year}
              </p>
              <p className="text-gray-400 text-sm">{edu.details}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
