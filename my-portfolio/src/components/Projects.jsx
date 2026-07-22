function Projects() {
  const projects = [
    {
      title: "Smart Disease Prediction System",
      description:
        "Developed a machine learning-based healthcare application that predicts diseases such as Diabetes, Anemia, and Heart Disease using 24 blood parameters. Built a Flask backend for data processing and generated detailed PDF diagnostic reports with over 90% prediction accuracy.",

      tech: [
        "Python",
        "Flask",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "SQL",
        "Machine Learning",
      ],

      github: "#",
      demo: "#",
    },

    {
      title: "Potato Leaf Disease Detection using TensorFlow",
      description:
        "Developed an AI-powered image classification system to detect potato leaf diseases using TensorFlow and deep learning. Trained a Convolutional Neural Network (CNN) on the PlantVillage dataset to classify Healthy, Early Blight, and Late Blight leaves with high accuracy. Implemented image preprocessing, data augmentation, and model optimization, and deployed the trained model for real-time disease prediction with treatment recommendations.",

      tech: [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Scikit-learn",
        "Deep Learning",
        "CNN",
      ],

      github: "#",
      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4">
          Projects
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Here are some of the projects I have built.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-blue-500/30 hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-slate-700 px-3 py-2 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  className="border border-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;