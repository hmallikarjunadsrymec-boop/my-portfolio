function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          About Me
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Get to know more about me, my journey, and my passion for technology.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>

            <h3 className="text-3xl font-semibold mb-6 text-blue-400">
              Who am I?
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              I'm <span className="text-blue-400 font-semibold">H. Mallikarjuna</span>,
              a Data Science graduate passionate about Software Development,
              Artificial Intelligence, and Machine Learning. I enjoy building
              innovative applications that solve real-world problems through technology.
            </p>

            <p className="text-gray-300 leading-8 text-lg mt-6">
              During my Data Science internship at <strong>Take It Smart (OPC) Pvt. Ltd.</strong>,
              I developed a CNN-based Potato Leaf Disease Detection System,
              achieving over <span className="text-blue-400 font-semibold">95% model accuracy</span>.
              This experience strengthened my skills in data preprocessing,
              feature engineering, machine learning model evaluation,
              and deployment of AI-powered applications.
            </p>

            <p className="text-gray-300 leading-8 text-lg mt-6">
              I also completed a <strong>Full Stack Development Course</strong> at
              <strong> KodNest Technologies</strong>, where I gained practical
              experience in Java, MySQL, HTML, CSS, Object-Oriented Programming,
              database management, and full stack application development through
              hands-on projects.
            </p>

            <p className="text-gray-300 leading-8 text-lg mt-6">
              My technical expertise includes Python, Java, SQL, Machine Learning,
              Flask, Streamlit, Power BI, Git, GitHub, Pandas, NumPy,
              and Scikit-learn. I enjoy continuously learning new technologies
              and improving my software development and problem-solving skills.
            </p>

            <p className="text-gray-300 leading-8 text-lg mt-6">
              I am currently seeking opportunities as a Software Engineer,
              Data Analyst, or AI/ML Engineer where I can contribute to
              impactful projects while growing professionally and creating
              innovative technology solutions.
            </p>

          </div>

          {/* Right Side */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition duration-300">
              <h2 className="text-4xl font-bold text-blue-400">8.49</h2>
              <p className="text-gray-300 mt-2">CGPA</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition duration-300">
              <h2 className="text-4xl font-bold text-blue-400">1</h2>
              <p className="text-gray-300 mt-2">Internship</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition duration-300">
              <h2 className="text-4xl font-bold text-blue-400">95%+</h2>
              <p className="text-gray-300 mt-2">ML Accuracy</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition duration-300">
              <h2 className="text-4xl font-bold text-blue-400">2026</h2>
              <p className="text-gray-300 mt-2">Graduate</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition duration-300">
              <h2 className="text-4xl font-bold text-blue-400">2+</h2>
              <p className="text-gray-300 mt-2">Projects</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition duration-300">
              <h2 className="text-4xl font-bold text-blue-400">1</h2>
              <p className="text-gray-300 mt-2">NPTEL Certificate</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;