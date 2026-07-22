import resume from "../assets/Malli.resume.pdf";
function Resume() {
  return (
    <section
      id="resume"
      className="min-h-screen bg-slate-900 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Resume
        </h2>

        <p className="text-center text-gray-400 mb-16">
          A quick overview of my education, technical skills, internship experience,
          and projects. You can also download my complete resume.
        </p>

        <div className="bg-slate-800 rounded-2xl p-10 shadow-lg">

          <h3 className="text-3xl font-bold text-blue-400 mb-8">
            H. Mallikarjuna
          </h3>

          <p className="text-lg text-gray-300 leading-8">
            Data Science graduate with practical experience in Python,
            SQL, Machine Learning, Flask, Streamlit, Power BI,
            Java, and Software Development. Experienced in building
            end-to-end AI applications, performing data analysis,
            and developing deployable machine learning solutions.
            Passionate about solving real-world problems through
            software engineering and artificial intelligence.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-10">

            <div>
              <h4 className="text-2xl font-semibold text-blue-400 mb-4">
                Technical Skills
              </h4>

              <ul className="space-y-2 text-gray-300">
                <li>• Python, Core Java, SQL, MySQL</li>
                <li>• HTML & CSS</li>
                <li>• Machine Learning</li>
                <li>• Pandas & NumPy</li>
                <li>• Scikit-learn</li>
                <li>• Flask & Streamlit</li>
                <li>• Power BI, DAX & Power Query</li>
                <li>• Git & GitHub</li>
              </ul>
            </div>

            <div>
              <h4 className="text-2xl font-semibold text-blue-400 mb-4">
                Highlights
              </h4>

              <ul className="space-y-2 text-gray-300">
                <li>🎓 B.Tech in Data Science & Engineering</li>
                <li>📈 CGPA: 8.49</li>
                <li>💼 Two Internship Experiences</li>
                <li>🤖 95%+ ML Model Accuracy</li>
                <li>📊 Smart Disease Prediction System</li>
                <li>🏆 NPTEL Python for Data Science Certified</li>
              </ul>
            </div>

          </div>

          <div className="mt-12 flex justify-center">

            <a
              href={resume}
              download
              className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl text-lg font-semibold"
            >
              📄 Download Resume
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Resume;