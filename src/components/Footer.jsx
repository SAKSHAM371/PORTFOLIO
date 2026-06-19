import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

function Footer() {
  return (
    <footer className="bg-[#050816] border-t border-white/10">

      <div className="max-w-7xl mx-auto px-8 py-12">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo */}

          <div>

            <h2
              className="
              text-4xl
              font-extrabold
              bg-gradient-to-r
              from-blue-500
              to-purple-500
              bg-clip-text
              text-transparent
              "
            >
              Saksham arya
            </h2>

            <p className="text-gray-500 mt-2">
              Frontend Developer • React Developer
            </p>

          </div>

          {/* Social */}

          <div className="flex gap-6">

            <a
              href="https://github.com/SAKSHAM371"
              target="_blank"
              className="
              w-12
              h-12
              rounded-full
              border
              border-white/10
              flex
              items-center
              justify-center
              hover:border-purple-500
              transition
              "
            >
              <FaGithub  className="text-white text-2xl" size={24}/>
            </a>

            <a
              href="https://www.linkedin.com/in/saksham-arya-9a71b0295/"
              target="_blank"
              className="
              w-12
              h-12
              rounded-full
              border
              border-white/10
              flex
              items-center
              justify-center
              hover:border-purple-500
              transition
              "
            >
              <FaLinkedin  className="text-white text-2xl" size={24} />
            </a>

            <a
              href="https://leetcode.com/u/Arya_saksham37/"
              target="_blank"
              className="
              w-12
              h-12
              rounded-full
              border
              border-white/10
              flex
              items-center
              justify-center
              hover:border-purple-500
              transition
              "
            >
              <SiLeetcode className="text-white text-2xl" size={24}/>
            </a>

          </div>

        </div>

        <div className="border-t border-white/10 mt-10 pt-8 text-center text-gray-500">

          © 2026 Saksham Arya • Built with React & Tailwind CSS

        </div>

      </div>

    </footer>
  );
}

export default Footer;