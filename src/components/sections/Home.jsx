    import React from "react";
    import { RevealOnScroll } from "../RevealOnScroll";
    import Typewriter from "typewriter-effect";
    import { FiDownload, FiFolder } from "react-icons/fi";

    export const Home = () => {
    return (
        <section
        id="home"
        className="min-h-screen  flex flex-col items-center justify-center relative z-[1] px-4"
        >
        <div className="relative w-full max-w-xl mx-auto lg:mx-0 mb-10 ">
            <img
            src="./undraw_programming_65t2.svg"
            alt=""
            className="w-full h-auto object-contain  floating"
            />
        </div>
        <RevealOnScroll>
            <div className="text-center z-10 px-4 ">
            <h1 className="text-4xl md:text-6xl font-bold  bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent loading-right min-h-[96px] md:min-h-[120px]">
                <Typewriter
                options={{
                    strings: [
                    "Hi, I'm Mohamed Emad ",
                    "Front-End Wizard with React ",
                    "Clean UI. Smooth UX. Always.",
                    "Let's build something awesome together !",
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 80,
                    deleteSpeed: 40,
                }}
                />
            </h1>

            <p className="text-gray-400 text-lg/8  mb-8 max-w-3xl mx-auto ">
                Front-End Developer crafting modern, responsive, and user-friendly
                web interfaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                href="#projects"
                className="flex bg-blue-500 text-white py-5 px-10 font-medium rounded transition relative overflow-hidden hover:translate-y-0.5 hover:shadow[0_0_15px_rgba(59,130,246,0.4)]"
                >
                View Projects
                <FiFolder size={18} className='mx-2'/>
                </a>
                <a
                href="https://drive.google.com/file/d/1XFIC_-X1uRz7ZI1x4FnCyqq7OcUBpwjW/view?usp=sharing"
                className="flex  border border-blue-500/50 text-blue-500 py-5 px-10 rounded font-medium transition-all duration-200 hover:translate-y-0.5 hover:shadow[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10"
                target="_blank"
                >
                Download CV
                <FiDownload size={18}  className='mx-2'/>
                </a>
            </div>
            </div>
        </RevealOnScroll>
        </section>
    );
    };
