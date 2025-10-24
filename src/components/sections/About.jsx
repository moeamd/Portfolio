    import React from "react";
    import { RevealOnScroll } from "../RevealOnScroll";
    import { FaHtml5, FaCss3Alt, FaReact, FaGithub } from "react-icons/fa";
    import { SiTypescript, SiMui, SiTailwindcss, SiRedux ,SiJavascript  } from "react-icons/si";

    export const About = () => {
    const skills = [
        { icon: <FaHtml5 className="text-orange-600" />, name: "HTML" },
        { icon: <FaCss3Alt className="text-blue-600" />, name: "CSS" },
        { icon: <SiJavascript className="text-yellow-400" />, name: "JavaScript" },
        { icon: <FaReact className="text-cyan-400" />, name: "React" },
        { icon: <SiTypescript className="text-blue-500" />, name: "TypeScript" },
        { icon: <SiMui className="text-blue-700" />, name: "Material UI" },
        { icon: <SiTailwindcss className="text-teal-400" />, name: "Tailwind CSS" },
        { icon: <SiRedux className="text-purple-500" />, name: "Redux" },
        {
        icon: <FaGithub className="text-black dark:text-white" />,
        name: "GitHub",
        },

    ];
    return (
        <section
        id="about"
        className="min-h-screen flex items-center justify-center py-20 "
        >
        <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 text-transparent text-center bg-clip-text ">
                About Me
            </h2>
            <div className=" rounded-xl p-8 border-white/10 border hover:translate-y-1 transition-all">
                <p className="text-gray-300 mb-6 text-center">
                I'm a passionate Front-End Developer with a solid background in
                HTML, CSS, and JavaScript, and hands-on experience with React and
                Redux. I love building responsive and interactive web applications
                that offer clean code and a great user experience. I'm always
                eager to learn new technologies and improve my skills to stay
                updated with the fast-evolving front-end landscape.
                </p>
                <div className="flex justify-center items-center">
                <div className="rounded-xl p-6 hover:translate-y-1 transition-all">
                    <h3 className="text-xl font-bold mb-4 text-center">Skills</h3>
                    <div className="flex flex-wrap gap-2 justify-center">
                    {skills.map((tech, key) => {
                        return (
                        <div
                            className="text-5xl mx-1 animate-spin-slow hover:animate-none transition"
                            key={key}
                            title={tech.name}
                        >
                            {tech.icon}
                        </div>
                        );
                    })}
                    </div>
                </div>
                </div>
            </div>
            <div className="max-w-3xl mx-auto px-2 mt-5">
                <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4"> 🏤Education</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-2  px-6">
                    <li>
                    <strong>Bachelor's Degree in Tourism Studies</strong> – Beni
                    Suef University
                    <br />
                    <span className="text-sm text-gray-400">
                        September 2020 – June 2024
                    </span>
                    <br />
                    <em>Degree: Very Good</em>
                    </li>
                    <li>
                    <strong>Front-End Web Development Track</strong> – Route
                    Academy
                    <br />
                    <span className="text-sm text-gray-400">
                        October 2021 – July 2022
                    </span>
                    <br />
                    In this course, I learned how to build web applications using
                    Node.js for the back end and HTML, CSS, and JavaScript for the
                    front end. I gained hands-on experience creating interactive
                    websites and connecting them to back-end services to create
                    complete, functional web apps.
                    </li>
                    <li>
                    <strong>ICPC Training</strong>
                    <br />
                    <span className="text-sm text-gray-400">
                        (June 2022 – September 2022)
                    </span>
                    <br />
                    Trained for 3 months with an ICPC team, focusing on
                    problem-solving and algorithmic challenges. Gained experience
                    in competitive programming, improving skills in data
                    structures, algorithms, and efficient problem-solving
                    techniques.
                    </li>
                </ul>
                </div>
            </div>
            </div>
        </RevealOnScroll>
        </section>
    );
    };
