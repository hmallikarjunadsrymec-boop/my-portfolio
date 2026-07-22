function Education() {
  const education = [
    {
      degree: "Bachelor of Technology in Data Science & Engineering",
      institution:
        "Rao Bahadur Y. Mahabaleshwarappa Engineering College (VTU, Belagavi)",
      year: "2022 - 2026",
      score: "CGPA: 8.49",
    },
    {
      degree: "Pre-University Course (Science)",
      institution: "Bellary Independent PU College",
      year: "2021",
      score: "Percentage: 82%",
    },
  ];

  return (
    <section
      id="education"
      className="min-h-screen bg-slate-900 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Education
        </h2>

        <p className="text-center text-gray-400 mb-16">
          My academic journey and educational background.
        </p>

        <div className="space-y-8">

          {education.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-blue-500/30 transition duration-300"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-center">

                <div>
                  <h3 className="text-2xl font-bold text-blue-400">
                    {item.degree}
                  </h3>

                  <p className="text-gray-300 mt-2 text-lg">
                    {item.institution}
                  </p>
                </div>

                <div className="mt-6 md:mt-0 text-left md:text-right">
                  <p className="text-gray-400 font-medium">
                    {item.year}
                  </p>

                  <p className="text-green-400 font-semibold mt-2">
                    {item.score}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;