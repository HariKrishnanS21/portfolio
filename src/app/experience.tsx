"use client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "RPA Developer",
      company: "Claysys Technologies",
      duration: "July 2023 – Sep 2025",
      description:
        "Automated 10+ business processes using AppForms and RPA Genie. Collaborated with cross-functional teams to integrate RPA solutions into client systems. Designed SQL queries and managed large datasets (50k+ rows) in SSMS for reporting and analytics. Maintained Data Integrity and high quality data flow",
      tech: ["Genie","Appforms","Analytics","UiPath", "Python", "SQL", "HTML", "JavaScript"],
    },
    {
      role: "Python Developer Intern",
      company: "Inamkes Infotech Pvt Ltd",
      duration: "Sep 2022 – Apr 2023",
      description:
        "Built Django web applications with REST APIs and interactive UIs using HTML/CSS. Implemented data analysis and visualization using Pandas, NumPy and Matplotlib for internal projects",
      tech: ["Python","Django","Numpy","Matplotlib", "Pandas", "Flask", "BeautifulSoup"],
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      {/* Section Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-400 flex items-center gap-3 mb-12"
      >
        <Briefcase className="text-blue-500" /> Experience
      </motion.h2>

      {/* Timeline */}
      <div className="relative border-l border-blue-500/30 pl-8 space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="relative"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-4 top-2 w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50 animate-pulse"></div>

            {/* Experience Card */}
            <div className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl hover:border-blue-500 transition">
              <h3 className="text-xl font-semibold text-white">
                {exp.role}
              </h3>
              <p className="text-blue-400">{exp.company}</p>
              <p className="text-sm text-gray-400 mb-3">{exp.duration}</p>
              <p className="text-gray-300 mb-4">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
