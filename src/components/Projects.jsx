function Projects() {
  const projects = [
    {
      title: "1. QueryPDF AI",
      tech: ["LangChain", "FAISS", "Ollama", "Python"],
      description:
        "A Retrieval-Augmented Generation chatbot that answers questions directly from PDF documents using semantic search.",
      features: [
        "PDF Parsing",
        "Semantic Search",
        "Vector Database",
        "Context Aware Responses",
      ],
      github: "https://github.com/SAKSHAM371/RAG-CHATBOT",
      demo: null,

      code: `const chunks = splitText(pdf);

const vectorStore =
FAISS.fromDocuments(
  chunks,
  embeddings
);

const answer =
llm.invoke(query);`,
    },

    {
      title: "2. Disaster Management System",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      description:
        "Full-stack disaster response platform with emergency alerts, rescue requests and management dashboard.",
      features: [
        "Emergency Alerts",
        "User Authentication",
        "Admin Dashboard",
        "Real-time Updates",
      ],
      github: "https://github.com/T1GER0P/Disaster-Alert-System",
      demo: null,

      code: `const alert = {
  disaster: "Flood",
  location: "Delhi",
  severity: "High"
};

notifyUsers(alert);

updateDashboard(alert);`,
    },

    {
      title: "3. DSA Visualizer",
      tech: ["React", "JavaScript", "Tailwind CSS", "MongoDB", "Express.js"],
      description:
        "Interactive visualization platform for sorting and searching algorithms.",
      features: [
        "Sorting Visualizer",
        "Searching Visualizer",
        "Responsive UI",
        "Interactive Controls",
      ],
      github: "https://github.com/SAKSHAM371/DSA_VISUALIZER",
      demo: "https://shiny-kulfi-a80aad.netlify.app/",

      code: `function bubbleSort(arr){

  for(let i=0;i<arr.length;i++){

    for(let j=0;j<arr.length-i-1;j++){

      if(arr[j] > arr[j+1]){
        swap(arr,j,j+1);
      }

    }

  }

  return arr;
}`,
    },

    {
      title: "4. Krafting Experience",
      tech: ["React.js", "JavaScript", "Tailwind CSS", "React Router", "HTML", "CSS"],
      description:
        "A responsive travel and holiday booking platform featuring domestic and international packages, destination explorer, and smooth multi-screen navigation.",
      features: [
        "User Authentication & Login",
        "Reusable React Components",
        "React Router Navigation",
        "Responsive Modern UI",
      ],
      github: "https://github.com/SAKSHAM371/KRAFTING-EXPERIENCE",
      demo: "https://curious-douhua-8d186b.netlify.app",

      code: `<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/packages" element={<Packages />} />
  <Route path="/login" element={<Login />} />
</Routes>`,
    },
  ];

  return (
    <section
      id="projects"
      className="bg-[#050816] text-white py-32 relative overflow-hidden scroll-mt-24"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-blue-600/10 blur-[150px] rounded-full"></div>

      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <p className="text-blue-400 tracking-[4px] text-sm mb-6">
          03 — WHAT I'VE BUILT
        </p>

        <h2
          className="
          text-5xl md:text-6xl
          font-extrabold
          bg-gradient-to-r
          from-blue-500
          to-purple-500
          bg-clip-text
          text-transparent
          "
        >
          Featured Projects
        </h2>

        <p className="text-gray-400 mt-4 text-lg">
          Some projects I've worked on recently.
        </p>

        <div className="space-y-12 mt-20">

          {projects.map((project, index) => (
            <div
              key={index}
              className="
              bg-slate-900/50
              border
              border-white/10
              rounded-3xl
              overflow-hidden

              hover:border-purple-500/40
              hover:-translate-y-2

              transition-all
              duration-500
              "
            >

              <div className="grid md:grid-cols-2">

                {/* LEFT */}

                <div className="p-10">

                  <h3 className="text-3xl font-bold">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mt-5 leading-8">
                    {project.description}
                  </p>

                  {/* Tech Stack */}

                  <div className="flex flex-wrap gap-3 mt-6">

                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="
                        px-4
                        py-2
                        rounded-full

                        border
                        border-purple-500/30

                        hover:border-purple-500
                        hover:bg-purple-500/10
                        hover:scale-105

                        transition-all
                        duration-300

                        cursor-pointer
                        "
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                  {/* Features */}

                  <div className="mt-8">

                    <h4 className="font-bold mb-4 text-lg">
                      Key Features
                    </h4>

                    <ul className="space-y-2 text-gray-300">

                      {project.features.map((feature, idx) => (
                        <li key={idx}>
                          ✓ {feature}
                        </li>
                      ))}

                    </ul>

                  </div>

                  {/* Buttons */}

                  <div className="flex flex-wrap gap-4 mt-8">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="
                      px-6
                      py-3
                      rounded-xl

                      bg-gradient-to-r
                      from-blue-500
                      to-purple-600

                      hover:scale-105

                      transition-all
                      duration-300
                      "
                    >
                      GitHub Repository
                    </a>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="
                        px-6
                        py-3
                        rounded-xl

                        border
                        border-purple-500

                        hover:bg-purple-500/10
                        hover:scale-105

                        transition-all
                        duration-300
                        "
                      >
                        Live Demo
                      </a>
                    )}

                  </div>

                </div>

                {/* RIGHT */}

                <div
                  className="
                  bg-black
                  p-8

                  bg-gradient-to-br
                  from-slate-950
                  to-[#0f172a]
                  "
                >

                  <div
                    className="
                    bg-slate-950/70
                    backdrop-blur-lg

                    rounded-2xl
                    h-full
                    p-6

                    border
                    border-white/10

                    hover:border-purple-500/40
                    hover:shadow-lg
                    hover:shadow-purple-500/10

                    transition-all
                    duration-500
                    "
                  >

                    <div className="flex gap-2 mb-5">

                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>

                    </div>

                    <pre
                      className="
                      text-sm
                      text-gray-400

                      whitespace-pre-wrap
                      overflow-hidden

                      leading-7
                      font-mono
                      "
                    >
                      {project.code}
                    </pre>

                  </div>

                </div>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
