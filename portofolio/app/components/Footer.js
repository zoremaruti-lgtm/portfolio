export default function Footer() {
  return (
    <footer className="text-center py-10 mt-20 border-t border-white/10">

      <p className="text-gray-400">
        © {new Date().getFullYear()} Sachin Zore 
      </p>

      <p className="text-sm text-gray-500 mt-2">
        Built using Next.js & Tailwind CSS
      </p>

    </footer>
  );
}