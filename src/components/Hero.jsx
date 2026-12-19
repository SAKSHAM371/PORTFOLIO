function Hero() {
  return (
    <section className="min-h-screen bg-[#050816] text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full"></div>
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-8 min-h-screen flex items-center">

        <div className="grid md:grid-cols-2 gap-20 items-center w-full">

          {/* LEFT SIDE */}

          <div>

            <p className="text-gray-400 text-sm tracking-wide mb-4">
              Available for Opportunities
            </p>

            <h1 className="text-6xl md:text-8xl font-extrabold leading-none">

              <span className="block text-white">
                Hey, I'm
              </span>

              <span className="block bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mt-2">
                Saksham
              </span>

              <span className="block bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Arya
              </span>

            </h1>

            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-8"></div>

            <p className="text-xl text-gray-300 mt-8">
              Frontend Developer • React Developer
            </p>

            <p className="text-gray-400 leading-8 mt-6 max-w-xl">
              Building modern web applications using React,
              JavaScript and AI technologies. Passionate about
              problem solving, DSA and creating beautiful user
              experiences.
            </p>

            <div className="flex gap-5 mt-10">

              <a
                href="#projects"
                className="
                px-8
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-blue-500
                to-purple-600
                hover:scale-105
                transition-all
                duration-300
                inline-block
                "
              >
                View Projects
              </a>

              <a
                href="/SAKSHAM_RESUME.pdf"
                download
                className="
                px-8
                py-4
                rounded-2xl
                border
                border-gray-700
                hover:border-purple-500
                transition-all
                duration-300
                inline-block
                "
              >
                Download CV
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="flex justify-center">

            <div className="relative w-[350px] h-[350px]">

              {/* OUTER RING */}

              <div
                className="
                absolute
                inset-0
                rounded-full
                border
                border-blue-500/40
                rotate-slow
                "
              ></div>

              {/* INNER RING */}

              <div
                className="
                absolute
                top-[25px]
                left-[25px]
                w-[300px]
                h-[300px]
                rounded-full
                border
                border-purple-500/40
                rotate-slow
                "
                style={{
                  animationDirection: "reverse",
                  animationDuration: "18s",
                }}
              ></div>

              {/* CENTER CIRCLE */}

              <div
                className="
                absolute
                top-[50px]
                left-[50px]
                w-[250px]
                h-[250px]
                rounded-full
                bg-gradient-to-br
                from-blue-500/20
                to-purple-500/20
                backdrop-blur-lg
                border
                border-white/10
                flex
                items-center
                justify-center
                "
              >

                <h1
                  className="
                  text-7xl
                  font-extrabold
                  bg-gradient-to-r
                  from-blue-500
                  to-purple-500
                  bg-clip-text
                  text-transparent
                  "
                >
                  SA
                </h1>

              </div>

              {/* REACT */}

              <div
                className="
                absolute
                top-8
                -left-16
                bg-slate-900
                border
                border-slate-800
                px-4
                py-2
                rounded-xl
                float1
                hover:scale-110
                hover:border-purple-500
                hover:shadow-lg
                hover:shadow-purple-500/30
                transition-all
                duration-300
                cursor-pointer
                "
              >
                React
              </div>

              {/* NODE */}

              <div
                className="
                absolute
                top-16
                -right-16
                bg-slate-900
                border
                border-slate-800
                px-4
                py-2
                rounded-xl
                float2
                hover:scale-110
                hover:border-purple-500
                hover:shadow-lg
                hover:shadow-purple-500/30
                transition-all
                duration-300
                cursor-pointer
                "
              >
                Node.js
              </div>

              {/* MONGO */}

              <div
                className="
                absolute
                bottom-16
                -left-20
                bg-slate-900
                border
                border-slate-800
                px-4
                py-2
                rounded-xl
                float3
                hover:scale-110
                hover:border-purple-500
                hover:shadow-lg
                hover:shadow-purple-500/30
                transition-all
                duration-300
                cursor-pointer
                "
              >
                MongoDB
              </div>

              {/* PYTHON */}

              <div
                className="
                absolute
                bottom-8
                -right-16
                bg-slate-900
                border
                border-slate-800
                px-4
                py-2
                rounded-xl
                float4
                hover:scale-110
                hover:border-purple-500
                hover:shadow-lg
                hover:shadow-purple-500/30
                transition-all
                duration-300
                cursor-pointer
                "
              >
                Python
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;