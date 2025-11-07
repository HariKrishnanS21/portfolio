"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Mail,Phone,Linkedin } from "lucide-react";

export default function Home() {
  const roles = [
    "Python Developer",
    "RPA Developer",
    "AI Developer",
    "ML Engineer",
    "Data Engineer",
    "Analyst",
  ];

  const [index, setIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <main className="relative min-h-screen flex flex-col text-center items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black text-white px-6 overflow-hidden">

      <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse" />

      <div className="w-40 h-40 md:w-56 md:h-56 mb-8">
        <Image
          src="/avatar.png"
          alt="Hari Avatar"
          width={200}
          height={200}
          className="rounded-full border-4 border-blue-500 shadow-lg shadow-blue-500/50"
          priority
        />
      </div>

      <div className="justify-center max-w-lg">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Hi, I’m <span className="text-blue-400">Hari</span> 👋
        </h1>

        <div className="h-10 md:h-12 mb-6">
          <AnimatePresence mode="wait">
            <motion.h2
              key={roles[index]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-xl md:text-3xl font-medium text-gray-300"
            >
              {roles[index]}
            </motion.h2>
          </AnimatePresence>
        </div>

        <p className="text-gray-400 mb-8">
          I build intelligent systems that combine automation, backend
          engineering, and AI-driven insights to craft futuristic solutions.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => window.open("/Harikrishnan_Resume.pdf", "_blank")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Resume
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Contact Me
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
            />

            <motion.div
              className="fixed z-50 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-8 w-80 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-blue-400 mb-4">Contact Info</h2>
              <div className="space-y-4 text-gray-300 text-xs">
                <div className="flex items-center gap-3 justify-start">
                  <Mail className="text-blue-400" />
                  <span>harikrishnansreenivasan@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 justify-start">
                  <Phone className="text-blue-400" />
                  <span>+91 95678 72173</span>
                </div>
                <div className="flex items-center gap-3 justify-start">
                  <Linkedin className="text-blue-400" />
                  <a
                    href="https://www.linkedin.com/in/harii-krishnan-s-8aab0a21a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-300 underline"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
