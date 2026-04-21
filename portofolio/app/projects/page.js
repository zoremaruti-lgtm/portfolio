"use client";

import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "AI SaaS Platform",
      desc: "AI-based SaaS system with real-time data processing and cloud integration.",
    },
    {
      title: "E-Commerce System",
      desc: "Complete shopping platform with authentication, cart and payments.",
    },
    {
      title: "Portfolio Website",
      desc: "Modern portfolio with responsive UI and smooth animations.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white pt-28 pb-20">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6">

        <h1 className="text-4xl font-bold text-center mb-12">
          Featured Projects
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-900 border border-white/10 rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold mb-2">
                {p.title}
              </h2>

              <p className="text-gray-400 text-sm mb-4">
                {p.desc}
              </p>

              <button className="text-blue-400 text-sm hover:underline">
                View Details →
              </button>
            </motion.div>
          ))}

        </div>

      </div>
    </main>
  );
}