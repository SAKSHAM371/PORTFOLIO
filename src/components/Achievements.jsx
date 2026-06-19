function Achievements() {
  const achievements = [
    {
      number: "500+",
      label: "LeetCode Problems",
      description: "Solved across multiple topics",
    },

    {
      number: "8.5",
      label: "Current CGPA",
      description: "B.Tech CSE",
    },

    {
      number: "3+",
      label: "Major Projects",
      description: "FrontEnd & AI Based",
    },

    {
      number: "2027",
      label: "Graduation",
      description: "IMS Engineering College",
    },
  ];

  return (
    <section className="bg-[#050816] text-white py-32">

      <div className="max-w-7xl mx-auto px-8">

        <p className="text-blue-400 tracking-[4px] text-sm mb-6">
          04 — ACHIEVEMENTS
        </p>

        <h2 className="text-6xl font-extrabold">
          Numbers That Matter
        </h2>

        <p className="text-gray-400 mt-4">
          Milestones from my academic and coding journey.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {achievements.map((item, index) => (
            <div
              key={index}
              className="
              bg-slate-900/50
              border
              border-white/10
              rounded-3xl
              p-8
              hover:border-purple-500
              hover:-translate-y-2
              transition-all
              duration-300
              "
            >

              <h3
                className="
                text-5xl
                font-extrabold
                bg-gradient-to-r
                from-blue-500
                to-purple-500
                bg-clip-text
                text-transparent
                "
              >
                {item.number}
              </h3>

              <h4 className="text-xl font-semibold mt-5">
                {item.label}
              </h4>

              <p className="text-gray-400 mt-3">
                {item.description}
              </p>

            </div>
          ))}

        </div>

        {/* Bottom Banner */}

        <div
          className="
          mt-20
          rounded-3xl
          border
          border-white/10
          bg-slate-900/50
          p-10
          text-center
          "
        >

          <h3 className="text-3xl font-bold">
            Consistent Learning & Building 🚀
          </h3>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Focused on FrontEnd Development, Artificial Intelligence,
            Problem Solving and building scalable products.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Achievements;