    import React from "react";
    import { RevealOnScroll } from "../RevealOnScroll";
    import { FaHtml5, FaCss3Alt, FaReact, FaGithub } from "react-icons/fa";
    import {
    SiTypescript,
    SiMui,
    SiTailwindcss,
    SiRedux,
    SiJavascript,
    SiBootstrap
    } from "react-icons/si";
    import { BiNetworkChart } from "react-icons/bi"; 


    export const Projects = () => {
    const skills = {
        html: <FaHtml5 className="text-orange-600" />,
        css: <FaCss3Alt className="text-blue-600" />,
        Js: <SiJavascript className="text-yellow-400" />,
        React: <FaReact className="text-cyan-400" />,
        Material: <SiMui className="text-blue-700" />,
        tailwindcss: <SiTailwindcss className="text-teal-400" />,
        axios: <BiNetworkChart className="text-black dark:text-white" />,
        redux: <SiRedux className="text-purple-500" />,
        bootstrap: <SiBootstrap className="text-purple-700 font-bold"/>,
    };
    const porjectsArr = [
        {
        name: "Admin Dashboard",
        desc: "A responsive admin dashboard built with React.js and Material UI. Features reusable components, multi-page navigation using React Router, interactive forms with React Hook Form, and modern UI layout with integrated charts.",
        technology: [skills.html, skills.css, skills.Js, skills.React, skills.Material],
        image: "/dashbourd.PNG",
        link: "https://silver-starburst-b38101.netlify.app/",
        },
        {
        name: "Movie App",
        desc: "A responsive movie search application built with HTML, CSS, Bootstrap, and JavaScript. It allows users to search for movies using the OMDB API and displays results dynamically with movie details like poster, title, year, and rating. The app showcases API integration, asynchronous JavaScript (fetch), DOM manipulation, and user-friendly interface design. ",
        technology: [skills.html, skills.css, skills.Js, skills.axios],
        image: "/move.PNG",
        link: "https://moeamd.github.io/APP-MOVIE/index.html",
        },
        {
        name: "E-Commerce Website",
        desc: "A fully responsive e-commerce site built with HTML, CSS, Bootstrap, and JavaScript,featuring dynamic product listings from a fake API, an interactive shopping cart, and smooth UX. It showcases front-end skills like API integration, Bootstrap grid design, DOMmanipulation, and localStorage for cart management.",
        technology: [skills.html, skills.css, skills.Js, skills.axios, skills.bootstrap],
        image: "/Capture.PNG",
        link: "https://brilliant-malasada-c4d395.netlify.app/",
        },
        {
        name: "To-Do List",
        desc: "A fully responsive e-commerce site built with HTML, CSS, Bootstrap, and JavaScript,featuring dynamic product listings from a fake API, an interactive shopping cart, and smooth UX. It showcases front-end skills like API integration, Bootstrap grid design, DOMmanipulation, and localStorage for cart management.",
        technology: [skills.html, skills.css, skills.Js, skills.React],
        image: "/tod.PNG",
        link: "https://incomparable-sprite-cd7b14.netlify.app/",
        },
        {
        name: "Wether App",
        desc: "A fully responsive e-commerce site built with HTML, CSS, Bootstrap, and JavaScript,featuring dynamic product listings from a fake API, an interactive shopping cart, and smooth UX. It showcases front-end skills like API integration, Bootstrap grid design, DOMmanipulation, and localStorage for cart management.",
        technology: [skills.html, skills.css, skills.Js],
        image: "/Wether.PNG",
        link: "https://moeamd.github.io/weather-App/",
        },
    ];
    return (
        <section
        id="projects"
        className="min-h-screen flex items-center justify-center py-20"
        >
        <RevealOnScroll>
            <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 text-transparent text-center bg-clip-text ">
                Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {porjectsArr.map((proj, key) => {
                return (
                    <div
                    key={key}
                    className="group flex flex-col justify-between p-6 rounded-xl border border-white/10 
                                hover:border-blue-500/30 hover:shadow-[0_2px_12px_rgba(59,130,246,0.15)] 
                                transition-all duration-300 bg-slate-900/20"
                    >
                    <div className="overflow-hidden rounded-lg mb-5">
                        <img
                        src={proj.image}
                        alt={proj.name}
                        className="w-full h-auto transform transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                    </div>

                    <h3 className="text-xl font-bold mb-2 text-white">{proj.name}</h3>
                    <p className="text-gray-400 mb-4">{proj.desc}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {proj.technology.map((tech, key) => (
                        <span key={key} className="mx-2 text-2xl text-blue-400">
                            {tech}
                        </span>
                        ))}
                    </div>
                    <div className="mt-5 mb-5">
                        <a
                        href={proj.link}
                        className="text-blue-400 hover:text-blue-600 transition-colors my-4"
                        target="_blank"
                        >
                        View Project →{" "}
                        </a>
                    </div>
                    </div>
                );
                })}
            </div>
            </div>
        </RevealOnScroll>
        </section>
    );
    };
