const projects = [
  {
    title: "Mess Feedback System",
    category: "Web Application",
    description:
      "A feedback management system where students can rate breakfast, lunch and dinner. Teachers can view feedback reports and graphs.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    status: "Academic Project",
  },
  {
    title: "Smart Cold Storage",
    category: "IoT & Data Analytics",
    description:
      "An IoT-based system that monitors temperature and humidity to estimate fruit freshness during storage.",
    technologies: ["ESP32", "IoT", "Python", "Data Analytics"],
    status: "Mini Project",
  },
  {
    title: "CareerLens",
    category: "AI Web Application",
    description:
      "An AI-based employability analyzer concept that evaluates career readiness using resume and professional profile evidence.",
    technologies: ["React", "JavaScript", "AI"],
    status: "Prototype",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 bg-blue-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-blue-600 font-semibold">
            MY RECENT WORK
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            My Projects
          </h2>

          <p className="text-gray-600 mt-4">
            Some projects I have worked on and developed.
          </p>

        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden
              shadow-sm hover:shadow-xl
              transition duration-300 hover:-translate-y-2"
            >

              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-blue-200 to-blue-400
              flex items-center justify-center">

                <span className="text-6xl">💻</span>

              </div>

              {/* Project Details */}
              <div className="p-6">

                <p className="text-blue-600 text-sm font-semibold">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold text-gray-900 mt-2">
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7 mt-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">

                  {project.technologies.map((tech, i) => (

                    <span
                      key={i}
                      className="bg-blue-50 text-blue-700
                      text-xs px-3 py-2 rounded-full"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                <div className="border-t border-gray-100 mt-5 pt-4">

                  <p className="text-gray-500 text-sm">
                    {project.status}
                  </p>

                  <a
                    href="#contact"
                    className="inline-block text-blue-600
                    font-semibold mt-3 hover:text-blue-800"
                  >
                    Discuss a Similar Project →
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;