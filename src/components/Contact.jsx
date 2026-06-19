import emailjs from "@emailjs/browser";
import { useRef } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_fdk4lwq",
        "template_77cf1rg",
        form.current,
        "cVodn7dTPC2VQYACX"
      )
      .then(
        () => {
          alert("Message Sent Successfully 🚀");
          form.current.reset();
        },
        (error) => {
          console.log(error);
          alert("Failed To Send Message ❌");
        }
      );
  };

  return (
    <section
      id="contact"
      className="bg-[#050816] text-white py-32 relative overflow-hidden scroll-mt-24"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-blue-600/10 blur-[150px] rounded-full"></div>

      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <p className="text-blue-400 tracking-[4px] text-sm mb-6">
          05 — LET'S CONNECT
        </p>

        <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          Let's Build Something Amazing
        </h2>

        <p className="text-gray-400 mt-4 max-w-2xl text-lg">
          Whether it's a project, internship opportunity or just a tech
          discussion — feel free to reach out.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-20">

          {/* Contact Info */}

          <div
            className="
            bg-slate-900/50
            border border-white/10
            rounded-3xl
            p-10
            backdrop-blur-sm

            hover:border-purple-500/40
            hover:-translate-y-2

            transition-all
            duration-500
            "
          >
            <h3 className="text-3xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-5">

              <a
                href="mailto:saksham170606@gmail.com"
                className="
                flex items-center gap-4
                border border-white/10
                rounded-2xl
                p-5

                hover:border-purple-500
                hover:bg-purple-500/10

                transition-all duration-300
                "
              >
                <FaEnvelope size={22} />
                <span>saksham170606@gmail.com</span>
              </a>

              <a
                href="https://github.com/SAKSHAM371"
                target="_blank"
                rel="noreferrer"
                className="
                flex items-center gap-4
                border border-white/10
                rounded-2xl
                p-5

                hover:border-purple-500
                hover:bg-purple-500/10

                transition-all duration-300
                "
              >
                <FaGithub size={22} />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/saksham-arya-9a71b0295/"
                target="_blank"
                rel="noreferrer"
                className="
                flex items-center gap-4
                border border-white/10
                rounded-2xl
                p-5

                hover:border-purple-500
                hover:bg-purple-500/10

                transition-all duration-300
                "
              >
                <FaLinkedin size={22} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://leetcode.com/u/Arya_saksham37/"
                target="_blank"
                rel="noreferrer"
                className="
                flex items-center gap-4
                border border-white/10
                rounded-2xl
                p-5

                hover:border-purple-500
                hover:bg-purple-500/10

                transition-all duration-300
                "
              >
                <SiLeetcode size={22} />
                <span>LeetCode</span>
              </a>

            </div>
          </div>

          {/* Contact Form */}

          <div
            className="
            bg-slate-900/50
            border border-white/10
            rounded-3xl
            p-10
            backdrop-blur-sm

            hover:border-blue-500/40
            hover:-translate-y-2

            transition-all
            duration-500
            "
          >
            <h3 className="text-3xl font-bold mb-8">
              Quick Message
            </h3>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-5"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="
                w-full
                p-4
                rounded-xl
                bg-black/40
                border border-white/10

                outline-none
                focus:border-purple-500
                "
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="
                w-full
                p-4
                rounded-xl
                bg-black/40
                border border-white/10

                outline-none
                focus:border-purple-500
                "
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                required
                className="
                w-full
                p-4
                rounded-xl
                bg-black/40
                border border-white/10

                outline-none
                focus:border-purple-500
                "
              />

              <button
                type="submit"
                className="
                w-full
                py-4
                rounded-xl

                bg-gradient-to-r
                from-blue-500
                to-purple-600

                hover:scale-[1.02]

                transition-all
                duration-300
                "
              >
                Send Message 🚀
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;

