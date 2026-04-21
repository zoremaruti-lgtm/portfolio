"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-24">

      {/* HERO */}
      <div className="max-w-4xl text-center">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
        >
          Designing Clean & <br />
          <span className="text-blue-400">Modern Web Experiences</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-400 text-lg mb-10"
        >
          I build high-quality, scalable and visually appealing web applications
          using modern technologies like Next.js, React and Tailwind.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center gap-4 flex-wrap"
        >
          <Link
            href="/projects"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-medium transition"
          >
            View Projects
          </Link>

          <Link
            href="/contact"
            className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white hover:text-black transition"
          >
            Hire Me
          </Link>
        </motion.div>

      </div>

      {/* ABOUT SECTION */}
<div className="max-w-4xl mt-24 text-center">
  <h2 className="text-3xl font-semibold mb-4">About Me</h2>

  <p className="text-gray-400 leading-relaxed">
    I am a passionate web developer focused on building modern,
    high-performance applications using technologies like Next.js and React.
    I enjoy creating clean UI, smooth user experiences, and scalable systems.
  </p>
</div>

{/* SKILLS */}
<div className="max-w-4xl mt-16">

  <h2 className="text-3xl font-semibold text-center mb-6">
    Skills
  </h2>

  <div className="flex flex-wrap justify-center gap-4">

    {["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind"].map((skill, i) => (
      <div
        key={i}
        className="px-4 py-2 bg-slate-900 border border-white/10 rounded-lg text-sm"
      >
        {skill}
      </div>
    ))}

  </div>

</div>

      {/* FEATURES SECTION */}
      <div className="max-w-5xl grid md:grid-cols-3 gap-6 mt-20 w-full">

        {[
          {
            title: "Clean UI",
            desc: "Modern, minimal and responsive designs.",
          },
          {
            title: "Performance",
            desc: "Fast and optimized applications.",
          },
          {
            title: "Scalable Code",
            desc: "Structured and maintainable codebase.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className="bg-slate-900 border border-white/10 p-6 rounded-xl"
          >
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.desc}</p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}