import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className=" fixed  top-0 left-0 w-full z-50">
      <div className="flex items-center justify-between px-10 py-6">
        <div className="text-white text-xl tracking-widest">HexusDev</div>

        <nav
          className="hidden font-Playfair md:flex gap-10 text-white/80 bg-white/10 
          backdrop-blur-md rounded-full px-8 py-3 border border-white/20"
        >
          <a href="/" className="hover:text-amber-400 transition">
            Work
          </a>
          <a href="/about" className="hover:text-amber-400 transition">
            About
          </a>
          <a href="/contact" className="hover:text-amber-400 transition">
            Contact
          </a>
        </nav>

        <button className="md:hidden text-white">
          <Menu size={26} />
        </button>
      </div>
    </header>
  );
}
