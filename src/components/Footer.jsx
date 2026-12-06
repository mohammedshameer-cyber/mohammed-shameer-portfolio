function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo and Description */}
          <div>

            <h2 className="text-2xl font-bold text-blue-600">
              Shameer<span className="text-gray-900">.</span>
            </h2>

            <p className="text-gray-600 mt-4 leading-7">
              Building modern websites and digital
              experiences with passion and creativity.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-bold text-gray-900">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 mt-4">

              <a href="#home" className="text-gray-600 hover:text-blue-600">
                Home
              </a>

              <a href="#about" className="text-gray-600 hover:text-blue-600">
                About
              </a>

              <a href="#skills" className="text-gray-600 hover:text-blue-600">
                Skills
              </a>

              <a href="#projects" className="text-gray-600 hover:text-blue-600">
                Projects
              </a>

              <a href="#contact" className="text-gray-600 hover:text-blue-600">
                Contact
              </a>

            </div>

          </div>

          {/* Social Links */}
          <div>

            <h3 className="text-lg font-bold text-gray-900">
              Connect With Me
            </h3>

            <div className="flex flex-col gap-3 mt-4">

              <a
                href="https://github.com/mohammedshameer-cyber"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 hover:text-blue-600"
              >
                GitHub ↗
              </a>

              <a
                href="http://linkedin.com/in/mohammed-shameer-k-1960443b3/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-600 hover:text-blue-600"
              >
                LinkedIn ↗
              </a>

              <a
                href="mailto:mohammedshameer708@example.com"
                className="text-gray-600 hover:text-blue-600"
              >
                Email ↗
              </a>

            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-10 pt-6 text-center">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Mohammed Shameer.
            All Rights Reserved.
          </p>

          <p className="text-blue-600 text-sm mt-2">
            Designed & Developed by Shameer ❤️
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;