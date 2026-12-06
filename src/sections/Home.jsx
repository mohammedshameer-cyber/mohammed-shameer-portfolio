
function Home() {
  return (
    <section
      id="home"
      className="fade-in min-h-[85vh] bg-blue-50 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-blue-600 font-semibold mb-4">
            Hello, Welcome to my Portfolio
          </p>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            I'm Shameer
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 mt-4">
            Full Stack Developer
          </h2>

          <p className="text-gray-600 mt-6 leading-8">
            I am a passionate developer who loves building
            modern websites and web applications.
            I enjoy turning creative ideas into useful
            digital experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-100"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center">
          <div className="floating w-72 h-72 md:w-96 md:h-96 bg-blue-200 rounded-full flex items-center justify-center">

            <div className="w-60 h-60 md:w-80 md:h-80 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-8xl">👨‍💻</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
