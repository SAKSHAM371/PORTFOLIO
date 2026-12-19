function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["C", "C++", "Python", "JavaScript", "TypeScript"],
    },
    {
      title: "Frontend",
      skills: [
        "React.js",
        "Redux Toolkit",
        "React Router",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Responsive Design",
      ],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
    },
    {
      title: "Databases & Vector DBs",
      skills: ["MongoDB", "MySQL", "FAISS", "ChromaDB"],
    },
    {
      title: "GenAI & LLM",
      skills: [
        "Generative AI",
        "RAG",
        "LLM Integration",
        "LangChain",
        "LangGraph",
        "Ollama",
        "Llama 3",
        "Sentence Transformers",
        "Semantic Search",
        "Agentic AI",
        "Prompt Engineering",
      ],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "Postman", "Vercel", "Netlify", "Render"],
    },
  ];

  const proficiency = [
    { skill: "JavaScript / React / TypeScript", value: 85 },
    { skill: "Backend (Node.js / Express / REST APIs)", value: 80 },
    { skill: "Databases (MongoDB / MySQL / FAISS)", value: 75 },
    { skill: "Python / GenAI / RAG", value: 80 },
    { skill: "DSA / C++", value: 90 },
  ];

  return (
    <section
      id="skills"
      className="bg-[#050816] text-white py-32 relative overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-blue-600/10 blur-[150px] rounded-full"></div>

      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <p className="text-blue-400 tracking-[4px] text-sm mb-6">
          02 — TECH ARSENAL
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
          Skills
        </h2>

        <p className="text-gray-400 mt-4 text-lg">
          Technologies I use to build modern full-stack web and AI applications.
        </p>

        {/* Skill Categories */}

        <div className="space-y-6 mt-16">

          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="
              bg-slate-900/50
              border border-white/10
              rounded-3xl
              p-6
              backdrop-blur-sm

              hover:border-purple-500/40
              hover:-translate-y-2

              transition-all
              duration-500
              "
            >

              <h3 className="text-xl font-bold mb-4 text-purple-400">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="
                    px-4
                    py-2
                    rounded-full

                    border
                    border-purple-500/30

                    bg-black/40

                    hover:border-purple-500
                    hover:bg-purple-500/10
                    hover:scale-110
                    hover:shadow-lg
                    hover:shadow-purple-500/20

                    transition-all
                    duration-300

                    cursor-pointer
                    "
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

        {/* Bottom Section */}

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {/* Progress Bars */}

          <div
            className="
            bg-slate-900/50
            border border-white/10
            rounded-3xl
            p-8
            backdrop-blur-sm

            hover:border-blue-500/40
            hover:-translate-y-2

            transition-all
            duration-500
            "
          >

            <h3 className="text-2xl font-bold mb-8">
              Core Proficiencies
            </h3>

            {proficiency.map((item, index) => (
              <div key={index} className="mb-8">

                <div className="flex justify-between mb-3">

                  <span className="text-gray-300">
                    {item.skill}
                  </span>

                  <span className="text-blue-400 font-semibold">
                    {item.value}%
                  </span>

                </div>

                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">

                  <div
                    className="
                    h-3
                    rounded-full

                    bg-gradient-to-r
                    from-blue-500
                    via-cyan-400
                    to-purple-500

                    shadow-lg
                    shadow-purple-500/20

                    transition-all
                    duration-1000
                    "
                    style={{
                      width: `${item.value}%`,
                    }}
                  ></div>

                </div>

              </div>
            ))}

          </div>

          {/* Focus Areas */}

          <div
            className="
            bg-slate-900/50
            border border-white/10
            rounded-3xl
            p-8
            backdrop-blur-sm

            hover:border-cyan-500/40
            hover:-translate-y-2

            transition-all
            duration-500
            "
          >

            <h3 className="text-2xl font-bold mb-8">
              Focus Areas
            </h3>

            <div className="space-y-5">

              <div
                className="
                border border-white/10
                rounded-xl
                p-4

                hover:border-purple-500
                hover:bg-purple-500/5
                hover:translate-x-2

                transition-all
                duration-300
                cursor-pointer
                "
              >
                🚀 Full-Stack (MERN) Development
              </div>

              <div
                className="
                border border-white/10
                rounded-xl
                p-4

                hover:border-purple-500
                hover:bg-purple-500/5
                hover:translate-x-2

                transition-all
                duration-300
                cursor-pointer
                "
              >
                🛠️ Backend & REST API Development
              </div>

              <div
                className="
                border border-white/10
                rounded-xl
                p-4

                hover:border-purple-500
                hover:bg-purple-500/5
                hover:translate-x-2

                transition-all
                duration-300
                cursor-pointer
                "
              >
                🤖 AI Applications & RAG Systems
              </div>

              <div
                className="
                border border-white/10
                rounded-xl
                p-4

                hover:border-purple-500
                hover:bg-purple-500/5
                hover:translate-x-2

                transition-all
                duration-300
                cursor-pointer
                "
              >
                🧠 Data Structures & Algorithms
              </div>

              <div
                className="
                border border-white/10
                rounded-xl
                p-4

                hover:border-purple-500
                hover:bg-purple-500/5
                hover:translate-x-2

                transition-all
                duration-300
                cursor-pointer
                "
              >
                ⚡ React Performance Optimization
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;
