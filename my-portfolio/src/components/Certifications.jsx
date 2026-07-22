function Certifications() {
  const certificates = [
    {
      title: "Python for Data Science",
      organization: "IIT Madras (NPTEL)",
      date: "August 2025",
      description:
        "Successfully completed the NPTEL certification on Python for Data Science, covering Python programming, data analysis, visualization, and practical applications in data science.",
      link: "#", // Replace with your certificate link or PDF later
    },
  ];

  return (
    <section
      id="certifications"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Certifications
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Professional certifications that support my technical knowledge.
        </p>

        <div className="space-y-8">

          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-blue-500/30 transition duration-300"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start">

                <div>
                  <h3 className="text-2xl font-bold text-blue-400">
                    🏆 {cert.title}
                  </h3>

                  <p className="text-lg text-gray-300 mt-2">
                    {cert.organization}
                  </p>

                  <p className="text-gray-400 mt-4 leading-7">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 md:mt-0 text-left md:text-right">

                  <p className="text-green-400 font-semibold">
                    {cert.date}
                  </p>

                  <a
                    href={cert.link}
                    className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-lg"
                  >
                    View Certificate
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

export default Certifications;