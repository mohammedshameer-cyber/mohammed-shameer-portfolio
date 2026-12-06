function About() {
  return (
    <section id="about" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            About Me
          </h2>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div className="bg-blue-50 rounded-2xl p-10 text-center">
            <div className="text-8xl mb-5">
              👨‍💻
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              Mohammed Shameer
            </h3>

            <p className="text-blue-600 mt-2">
              IT Student & Developer
            </p>
          </div>

          {/* Right Side */}
          <div>

            <h3 className="text-2xl font-bold text-gray-900">
              I'm a passionate developer.
            </h3>

            <p className="text-gray-600 leading-8 mt-5">
              I am an Information Technology student with
              an interest in web development and software
              development.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              I enjoy learning new technologies, solving
              programming problems, and creating useful
              applications. My goal is to build professional
              digital solutions for individuals and businesses.
            </p>

            {/* Details */}
            <div className="grid grid-cols-2 gap-5 mt-8">

              <div>
                <p className="text-gray-500 text-sm">Name</p>
                <p className="font-semibold text-gray-900">
                  Mohammed Shameer
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Location</p>
                <p className="font-semibold text-gray-900">
                  Theni, India
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Education</p>
                <p className="font-semibold text-gray-900">
                  B.Tech IT
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Role</p>
                <p className="font-semibold text-gray-900">
                  Developer
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;