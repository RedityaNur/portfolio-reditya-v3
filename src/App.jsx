import { MotionConfig } from "framer-motion";
import StarsBackground from "./components/StarsBackground";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StarsBackground />
      <div className="relative z-10">
        <Navbar />
        <Home />
        <About />
        <Projects />
        <Certificates />
        <Experience />
        <Contact />
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;