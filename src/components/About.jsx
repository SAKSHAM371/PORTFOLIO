import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-[#050816] text-white py-32 relative overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-blue-600/10 blur-[150px] rounded-full"></div>

      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        {/* Heading */}

        <p className="text-blue-400 tracking-[4px] text-sm mb-6">
          01 — WHO AM I
        </p>

        <h2 className="text-5xl md:text-7xl font-extrabold leading-tight max-w-4xl">
          Building The Future,
          <br />
          One Commit at a Time
        </h2>

        <p className="text-gray-400 mt-6 text-lg">
          A passionate developer turning complex problems into elegant
          solutions.
        </p>

        {/* Main Grid */}

        <div className="grid md:grid-cols-2 gap-10 mt-16">

          {/* LEFT CARD */}

          <div
            className="
            bg-slate-900/50
            border border-white/10
            rounded-3xl
            p-10
            backdrop-blur-sm
            hover:border-purple-500/40
            hover:-translate-y-2
            transition-all duration-500
            "
          >
            <p className="text-gray-300 leading-8">
             I'm a Full-Stack Developer specializing in the MERN stack, TypeScript, and Generative AI. I focus on building scalable web applications, solving complex DSA problems, and designing practical LLM workflows.
            </p>

            <p className="text-gray-400 leading-8 mt-6">
              From responsive React interfaces to local RAG chatbots and end-to-end backend APIs, I enjoy turning ideas into reliable products that solve real-world problems and deliver smooth user experiences.
            </p>

            {/* Stats */}

            <div className="border-t border-white/10 mt-10 pt-10">

              <div className="grid grid-cols-3 text-center">

                <div>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    500+
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    LeetCode
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    8.5
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    CGPA
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    2027
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    Graduation
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT SECTION */}

          <div className="space-y-8">

            {/* Education Card */}

            <div
              className="
              bg-slate-900/50
              border border-white/10
              rounded-3xl
              p-8
              backdrop-blur-sm
              hover:border-blue-500/40
              hover:-translate-y-2
              transition-all duration-500
              "
            >
              <h3 className="text-2xl font-bold">
                B.Tech — Computer Science & Engineering
              </h3>

              <p className="text-gray-400 mt-3">
                IMS Engineering College, Ghaziabad
              </p>

              <p className="text-blue-400 mt-3">
                2023 → 2027
              </p>
            </div>

            {/* Social Links */}

            <div
              className="
              bg-slate-900/50
              border border-white/10
              rounded-3xl
              p-8
              backdrop-blur-sm
              hover:border-purple-500/40
              transition-all duration-500
              "
            >
              <h3 className="text-2xl font-bold mb-6">
                Find Me Online
              </h3>

              <div className="grid grid-cols-2 gap-4">

                {/* GitHub */}

                <a
                  href="https://github.com/SAKSHAM371"
                  target="_blank"
                  rel="noreferrer"
                  className="
                  flex items-center gap-3
                  border border-white/10
                  rounded-xl
                  p-4
                  hover:border-blue-500
                  hover:bg-blue-500/10
                  hover:scale-105
                  transition-all duration-300
                  "
                >
                  <FaGithub className="text-xl" />
                  GitHub
                </a>

                {/* LeetCode */}

                <a
                  href="https://leetcode.com/u/Arya_saksham37/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                  flex items-center gap-3
                  border border-white/10
                  rounded-xl
                  p-4
                  hover:border-yellow-500
                  hover:bg-yellow-500/10
                  hover:scale-105
                  transition-all duration-300
                  "
                >
                  <FaCode className="text-xl" />
                  LeetCode
                </a>

                {/* LinkedIn */}

                <a
                  href="https://www.linkedin.com/in/saksham-arya-9a71b0295/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                  flex items-center gap-3
                  border border-white/10
                  rounded-xl
                  p-4
                  hover:border-cyan-500
                  hover:bg-cyan-500/10
                  hover:scale-105
                  transition-all duration-300
                  "
                >
                  <FaLinkedin className="text-xl" />
                  LinkedIn
                </a>

                {/* Email */}

                <a
                  href="mailto:saksham170606@gmail.com"
                  className="
                  flex items-center gap-3
                  border border-white/10
                  rounded-xl
                  p-4
                  hover:border-purple-500
                  hover:bg-purple-500/10
                  hover:scale-105
                  transition-all duration-300
                  "
                >
                  📧 Email
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;