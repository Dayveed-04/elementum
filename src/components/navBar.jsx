import { useState } from "react";
import { Link } from "react-router-dom";
import menuBar from "../assets/icons/menuBar.svg";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Studio", path: "/studio" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
  { name: "FAQs", path: "/faqs" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full px-8 py-5 flex items-center justify-between bg-white sticky top-0 z-50 relative">
      {/* Logo */}
      <Link
        to="/"
        className="font-gerbil text-xl font-light tracking-tight text-black"
      >
        Elementum
      </Link>

      {/* Nav Links - absolutely centered, desktop only */}
      <ul className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link
              to={link.path}
              className="text-sm text-gray-700 hover:text-black transition-colors duration-200"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Menu icon - always visible on right */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        className="flex-shrink-0"
      >
        <img src={menuBar} alt="menu" className="w-6 h-6" />
      </button>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <ul className="absolute top-full left-0 w-full bg-white flex flex-col items-center gap-6 py-6 shadow-md z-50">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className="text-sm text-gray-700 hover:text-black transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
