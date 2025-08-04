import "./Header.css";
import React, { useState } from "react";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header>
      <h1 data-aos="fade-down" data-aos-duration="1500" className="logo">
        &lt; SYBILLA.<span className="green-code">CODE</span> /&gt;
      </h1>

      <nav>
        <a data-aos="fade-down" data-aos-duration="1500" href="#home">
          início
        </a>
        <a data-aos="fade-down" data-aos-duration="2000" href="#about">
          sobre
        </a>
        <a data-aos="fade-down" data-aos-duration="2500" href="#projects">
          projetos
        </a>
      </nav>

      <a
        href="https://linktr.ee/syb.dev"
        data-aos="fade-down"
        data-aos-duration="1500"
        className="btn-contact"
        target="_blank"
        rel="noopener noreferrer"
      >
        contato
      </a>

      <div
        className={`menu-icon ${isMenuOpen ? "open" : ""}`}
        onClick={toggleMenu}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      <div className={`mobile-menu-overlay ${isMenuOpen ? "open" : ""}`}>
        <nav className="mobile-nav">
          <a href="#home" onClick={toggleMenu}>
            início
          </a>
          <a href="#about" onClick={toggleMenu}>
            sobre
          </a>
          <a href="#projects" onClick={toggleMenu}>
            projetos
          </a>
          <a
            href="https://linktr.ee/syb.dev"
            target="_blank"
            className="btn-contact-mobile"
            onClick={toggleMenu}
          >
            contato
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
