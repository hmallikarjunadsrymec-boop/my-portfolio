function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        "Python",
        "Core Java",
        "SQL",
        "MySQL",
        "HTML",
        "CSS",
      ],
    },
    {
      title: "Data Science & Machine Learning",
      skills: [
        "Machine Learning",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "EDA",
        "Data Visualization",
      ],
    },
    {
      title: "Tools & Frameworks",
      skills: [
        "Power BI",
        "Power Query",
        "DAX",
        "Flask",
        "Streamlit",
        "Git",
        "GitHub",
        "Excel",
      ],
    },
    {
      title: "Core Concepts",
      skills: [
        "Data Structures",
        "Algorithms",
        "OOP",
        "DBMS",
        "Operating Systems",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-900 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Skills
        </h2>

        <p className="text-center text-gray-400 mb-14">
          Technologies, tools, and concepts I work with.
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-blue-500/30 transition duration-300"
            >
              <h3 className="text-2xl font-semibold text-blue-400 mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-slate-700 px-4 py-2 rounded-full text-gray-200 hover:bg-blue-600 transition duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;