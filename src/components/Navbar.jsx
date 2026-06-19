function Navbar() {
  return (
    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      backdrop-blur-xl

      bg-[#050816]/80

      border-b
      border-white/10

      transition-all
      duration-500
      "
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}

        <h1
          className="
          text-3xl
          font-extrabold

          bg-gradient-to-r
          from-blue-500
          to-purple-500

          bg-clip-text
          text-transparent
          "
        >
          Saksham Arya
        </h1>

        {/* Menu */}

        <ul
          className="
          hidden
          md:flex
          items-center
          gap-10

          text-sm
          uppercase
          tracking-[3px]

          text-gray-300
          "
        >
          <li>
            <a
              href="#about"
              className="
              hover:text-purple-500
              transition-all
              duration-300
              "
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="
              hover:text-purple-500
              transition-all
              duration-300
              "
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="
              hover:text-purple-500
              transition-all
              duration-300
              "
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="
              hover:text-purple-500
              transition-all
              duration-300
              "
            >
              Contact
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
