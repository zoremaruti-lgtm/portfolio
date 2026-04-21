import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-semibold text-blue-400 tracking-wide">
          Sachin Zore
        </h1>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-sm text-gray-300">
          <Link href="/" className="hover:text-blue-400 transition">Home</Link>
          <Link href="/projects" className="hover:text-blue-400 transition">Projects</Link>
          <Link href="/contact" className="hover:text-blue-400 transition">Contact</Link>
        </nav>

      </div>
    </header>
  );
}