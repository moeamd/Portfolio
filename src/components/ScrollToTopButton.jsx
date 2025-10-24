    import React, { useEffect, useState } from "react";
    import { FaArrowUp } from "react-icons/fa";

    const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        const toggleVisibility = () => {
        if (window.scrollY > 600) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
        };
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);
    const scrollToTop = () => {
        window.scrollTo({
        top: 0,
        behavior: "smooth",
        });
    };
    return (
        <>
        {isVisible && (
            <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-800 text-white text-3xl rounded-full p-2 shadow-lg transition "
            >
            <FaArrowUp />
            </button>
        )}
        </>
    );
    };

    export default ScrollToTopButton;
