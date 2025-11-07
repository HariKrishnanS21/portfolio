"use client";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "Databricks Generative AI Fundamentals",
      issuer: "Databricks",
      year: "2025",
      link: "https://drive.google.com/file/d/1Vui13LkjRpBtoiw8y27BW-ggGA9lKQtx/view?usp=sharing",
    }
  ];

  return (
    <section id="certifications" className="max-w-6xl mx-auto px-6 py-20">
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-400 flex items-center gap-3 mb-12"
      >
        <Award className="text-blue-400 w-8 h-8" /> Certifications
      </motion.h2>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {certifications.map((cert, index) => (
          <motion.a
            key={index}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -6, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{once:true}}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="p-6 rounded-2xl bg-gray-900/40 border border-gray-800 shadow-lg shadow-blue-500/10 
                       hover:shadow-blue-500/40 hover:border-blue-500 transition backdrop-blur-md"
          >
            <h3 className="text-lg font-semibold text-white mb-2">
              {cert.title}
            </h3>
            <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
            <p className="text-blue-400 text-xs font-medium">{cert.year}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
