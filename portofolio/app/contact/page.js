"use client";

import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <Navbar />

      <div className="max-w-xl text-center">

        <h1 className="text-4xl font-semibold mb-4">
          Let’s Work Together
        </h1>

        <p className="text-gray-400 mb-8">
          I'm open to internships, freelance work and collaborations.
        </p>

        <a
          href="mailto:sachin@example.com"
          className="inline-block px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg transition"
        >
          Send Email
        </a>

      </div>
    </main>
  );
}