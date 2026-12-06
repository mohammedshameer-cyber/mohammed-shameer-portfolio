function Experience() {
  return (
    <section id="experience" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-blue-600 font-semibold">
            MY JOURNEY
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            Education & Experience
          </h2>

          <p className="text-gray-600 mt-4">
            My academic background and professional journey.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Education */}
          <div>

            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              🎓 Education
            </h3>

            <div className="border-l-4 border-blue-500 pl-6 space-y-8">

              <div>
                <p className="text-blue-600 font-semibold">
                  Currently Studying
                </p>

                <h4 className="text-xl font-bold text-gray-900 mt-2">
                  B.Tech Information Technology
                </h4>

                <p className="text-gray-600 mt-2">
                  Kongu Engineering College
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  Undergraduate Student
                </p>
              </div>

              <div>
                <p className="text-blue-600 font-semibold">
                  Higher Secondary Education
                </p>

                <h4 className="text-xl font-bold text-gray-900 mt-2">
                  12th Standard
                </h4>

                <p className="text-gray-600 mt-2">
                  Bharathi Vidya Mandir
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  Percentage: 78%
                </p>
              </div>

            </div>

          </div>

          {/* Experience */}
          <div>

            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              💼 Experience
            </h3>

            <div className="bg-blue-50 rounded-2xl p-8">

              <div className="text-4xl mb-5">
                🚀
              </div>

              <h4 className="text-xl font-bold text-gray-900">
                Fresher Developer
              </h4>

              <p className="text-blue-600 font-semibold mt-2">
                Personal & Academic Projects
              </p>

              <p className="text-gray-600 leading-7 mt-4">
                I am building my development skills through
                academic and personal projects. I enjoy
                learning new technologies, solving problems
                and developing practical applications.
              </p>

              <div className="mt-6">

                <span className="bg-white text-blue-700
                px-4 py-2 rounded-full text-sm font-medium">
                  Open to Opportunities
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;