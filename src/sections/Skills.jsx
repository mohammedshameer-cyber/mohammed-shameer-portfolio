const skills = [
  {
    name: "HTML",
    level: "Frontend",
    icon: "🌐",
  },
  {
    name: "CSS",
    level: "Frontend",
    icon: "🎨",
  },
  {
    name: "JavaScript",
    level: "Frontend",
    icon: "⚡",
  },
  {
    name: "React.js",
    level: "Frontend",
    icon: "⚛️",
  },
  {
    name: "Java",
    level: "Programming",
    icon: "☕",
  },
  {
    name: "C",
    level: "Programming",
    icon: "💻",
  },
  {
    name: "C++",
    level: "Programming",
    icon: "⚙️",
  },
  {
    name: "Tailwind CSS",
    level: "Frontend",
    icon: "💨",
  },
];

function Skills() {
  return (
    <section id="skills" className="py-24 bg-blue-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-blue-600 font-semibold">
            WHAT I KNOW
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            My Skills
          </h2>

          <p className="text-gray-600 mt-4">
            Technologies and tools I use to build applications.
          </p>

        </div>

        {/* Skills Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm
              hover:shadow-lg hover:-translate-y-2
              transition duration-300 text-center"
            >

              <div className="text-4xl mb-4">
                {skill.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                {skill.name}
              </h3>

              <p className="text-blue-600 text-sm mt-2">
                {skill.level}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;