function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-900 text-white flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl w-full">

        <h2 className="text-5xl font-bold text-center mb-4">
          Contact Me
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Feel free to contact me for internships, jobs or collaborations.
        </p>

        <div className="bg-slate-800 rounded-2xl p-8 shadow-lg space-y-6">

          <div>
            <h3 className="text-blue-400 font-semibold">📧 Email</h3>
            <a
             href="mailto:hmallikarjuna.ds.rymec@gmail.com"
              className="hover:text-blue-400"
            >
              yourmail@gmail.com
            </a>
          </div>

          <div>
            <h3 className="text-blue-400 font-semibold">📱 Phone</h3>
            <a
              href="tel:+919606303197"
              className="hover:text-blue-400"
            >
              +91 99999 99999
            </a>
          </div>

          <div>
            <h3 className="text-blue-400 font-semibold">📍 Location</h3>
            <p>Ballari, Karnataka, India</p>
          </div>

          <div>
            <h3 className="text-blue-400 font-semibold">💼 LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/h-mallikarjuna-8b946231b"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400"
            >
              linkedin.com/in/yourprofile
            </a>
          </div>

          <div>
            <h3 className="text-blue-400 font-semibold">💻 GitHub</h3>
            <a
              href="https://github.com/hmallikarjunadsrymec-boop"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400"
            >
              github.com/yourusername
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;