import profile from "../assets/malli.jpg";
import resume from "../assets/Malli.resume.pdf";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-10"
    >
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between">

        <div className="md:w-1/2">
          <h3 className="text-2xl mb-3">👋 Hello, I'm</h3>

          <h1 className="text-6xl font-bold mb-4">
            H. Mallikarjuna
          </h1>

          <h2 className="text-3xl text-blue-400 mb-5">
            Data Science Graduate
          </h2>

          <p className="text-gray-300 mb-8">
            Passionate about Full Stack Development,
            Artificial Intelligence and Machine Learning.
            I enjoy building modern web applications
            and solving real-world problems.
          </p>

          <div className="flex gap-4">
            <a
              href={resume}
              download
              className="bg-blue-600 px-6 py-3 rounded-lg"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="border border-white px-6 py-3 rounded-lg"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
          <img
            src={profile}
            alt="Mallikarjuna"
            className="w-80 h-80 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;