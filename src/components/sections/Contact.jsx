  import { useState } from "react";
  import { RevealOnScroll } from "../RevealOnScroll";
  import { Linkedin, Mail, Github } from "lucide-react";
  import Swal from "sweetalert2";
  import emailjs from "emailjs-com";
  export const Contact = () => {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      message: "",
      time: new Date().toLocaleString(),
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log("Service ID:", import.meta.env.VITE_SERVICE_ID);
      console.log("Template ID:", import.meta.env.VITE_TEMPLATE_ID);
      console.log("Public Key:", import.meta.env.VITE_PUBLIC_KEY);
      emailjs
        .sendForm(
          import.meta.env.VITE_SERVICE_ID,
          import.meta.env.VITE_TEMPLATE_ID,
          e.target,
          import.meta.env.VITE_PUBLIC_KEY
        )
        .then((result) => {
          setFormData({ name: "", email: "", message: "" });
          Swal.fire({
            title: "Sent!",
            text: "Your message has been delivered successfully.",
            icon: "success",
            confirmButtonColor: "#3B82F6",
          });
        })
        .catch((error) => {
          console.error(error.text);
          Swal.fire({
            title: "Error!",
            text: "Something went wrong. Please try again.",
            icon: "error",
            confirmButtonColor: "#EF4444",
          });
        });
    };

    return (
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center py-20"
      >
        <RevealOnScroll>
          <div className="px-4 w-[340px] md:w-[400px] xl:w-[600px]">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 text-transparent text-center bg-clip-text">
              Get In Touch
            </h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="relative">
                <input
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                  }}
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-500/5  "
                  placeholder="Name..."
                />
              </div>
              <div className="relative">
                <input
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                  }}
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-500/5  "
                  placeholder="example@gmail.com"
                />
              </div>
              <div className="relative">
                <textarea
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                  }}
                  rows={6}
                  id="message"
                  name="message"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-500/5  "
                  placeholder="message..."
                />
              </div>
              <div className="relative">
                <button className="w-full bg-blue-500 py-3 px-6 font-medium rounded  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] hover:bg-blue-600 transition-all text-white overflow-hidden">
                  Send message
                </button>
              </div>

              <div className="w-50  flex items-center justify-between mx-auto">
                {" "}
                <a href="https://github.com/moeamd" target="_blank">
                  <Github className="w-6 h-6 text-gray-200 hover:text-blue-400" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mohamed-emad-8b0385222/"
                  target="_blank"
                >
                  <Linkedin className="w-6 h-6 text-gray-200 hover:text-blue-400" />
                </a>
              </div>
            </form>
          </div>
        </RevealOnScroll>
      </section>
    );
  };
