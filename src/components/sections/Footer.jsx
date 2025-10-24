
    import { FaGithub, FaLinkedin } from "react-icons/fa";
    import { FiMail } from "react-icons/fi";

    export const Footer = () => {
    return (
        <footer className="w-full bg-gray-900/20 dark:bg-white/5 backdrop-blur-lg text-gray-400 py-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p>© 2025 Mohamed Emad. All rights reserved.</p>
            <div className="flex space-x-4 text-lg">
            <a
                href="https://github.com/moeamd"
                target="_blank"
                className="hover:text-white"
            >
                <FaGithub />
            </a>
            <a
                href="https://linkedin.com/in/..."
                target="_blank"
                className="hover:text-white"
            >
                <FaLinkedin />
            </a>
            <a href="mailto:your@email.com" className="hover:text-white">
                <FiMail />
            </a>
            </div>
        </div>
        </footer>
    );
    };
