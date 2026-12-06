const services = [
  {
    icon: "🌐",
    title: "Web Development",
    description:
      "Building modern and responsive websites using HTML, CSS, JavaScript and React.",
  },
  {
    icon: "⚛️",
    title: "React Development",
    description:
      "Creating interactive and user-friendly web applications using React.",
  },
  {
    icon: "🎨",
    title: "Frontend Development",
    description:
      "Designing clean, attractive and responsive user interfaces.",
  },
  {
    icon: "💻",
    title: "Website Design",
    description:
      "Creating professional website layouts for personal brands and businesses.",
  },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-blue-600 font-semibold">
            WHAT I OFFER
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            My Services
          </h2>

          <p className="text-gray-600 mt-4">
            Helping businesses and individuals build their online presence.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-blue-50 p-8 rounded-2xl
              hover:bg-blue-100 hover:-translate-y-2
              transition duration-300"
            >

              <div className="text-5xl mb-6">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {service.description}
              </p>

              <a
                href="#contact"
                className="inline-block text-blue-600 font-semibold mt-6 hover:text-blue-800"
              >
                Contact Me →
              </a>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;