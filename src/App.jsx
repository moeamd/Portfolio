import { useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import "./index.css";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Home } from "./components/sections/Home";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";
import { Contact } from "./components/sections/Contact";
import StarsCanvas from "./components/StarsCanvas";
import ScrollToTopButton from "./components/ScrollToTopButton";
import { Footer } from "./components/sections/Footer";


function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      <div
        className={`h-full transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        } bg-transparent text-gray-100`}
      >

        <StarsCanvas/>
        <Navbar  menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
        <MobileMenu  menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
        <Home/>
        <About/>
        <Projects/>
        <Contact/>
        <ScrollToTopButton/>
        <Footer/>
      </div>
    </>
  );
}

export default App;
