import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./components/Header/Header";
import HomeSection from "./components/HomeSection/HomeSection";
import AboutSection from "./components/AboutSection/AboutSection";
import ProjectsSection from "./components/ProjectSection/ProjectSection";
import Footer from "./components/Footer/Footer";

import "./style.css";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="container">
      <Header />

      <main>
        <HomeSection />
        <AboutSection />
        <ProjectsSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
