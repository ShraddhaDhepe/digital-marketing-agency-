export default function Navbar() {
  return (
    <nav className="w-full bg-black border-b border-gray-800 px-4 py-3 fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
            <span className="text-black font-black text-sm">G</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            GrowthEdge <span className="text-yellow-400">Media</span>
          </span>
        </div>
        <a
          href="#lead-form"
          className="bg-yellow-400 text-black text-sm font-bold px-4 py-2 rounded-lg hover:bg-yellow-300 transition-colors"
        >
          Book Free Audit
        </a>
      </div>
    </nav>
  );
}
