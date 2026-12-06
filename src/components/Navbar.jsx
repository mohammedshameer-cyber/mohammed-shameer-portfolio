import { useState } from 'react';

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
  ];

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-blue-600">
            Shameer<span className="text-gray-800">.</span>
          </h1>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 font-medium hover:text-blue-600"
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* Desktop Contact */}
          <a
            href="#contact"
            className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Contact Me
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-gray-800"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 pt-6 pb-3">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-600 font-medium hover:text-blue-600"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-blue-600 text-white px-5 py-3 rounded-lg text-center"
            >
              Contact Me
            </a>

          </div>
        )}

      </div>

    </nav>
  );
}

export default Navbar;