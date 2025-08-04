// src/components/Footer.jsx
import React from "react";
import { GitHub, Linkedin } from "react-feather";
import "./Footer.css";

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-text">
        <p>
          &copy; 2025, todos os direitos reservados. <br /> Desenvolvido com ❤️
          por{" "}
          <a
            href="https://www.linkedin.com/in/sybilla-coppi-955bb1274"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            sybzinha
          </a>
        </p>
      </div>

      <div className="footer-social-links">
        <a
          href="https://github.com/sybzinha"
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
        >
          <GitHub size={20} />
        </a>

        <a
          href="https://www.linkedin.com/in/sybilla-coppi-955bb1274"
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
        >
          <Linkedin size={20} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
