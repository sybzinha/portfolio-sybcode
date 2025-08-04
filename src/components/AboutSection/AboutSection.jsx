import React from "react";
import htmlBadge from "../../assets/images/badges/html.png";
import cssBadge from "../../assets/images/badges/css.png";
import jsBadge from "../../assets/images/badges/js.png";
import reactBadge from "../../assets/images/badges/react.png";
import javaBadge from "../../assets/images/badges/java.png";
import sybillaProfile from "../../assets/images/sysy.png";

import "./AboutSection.css";

const hardSkills = [
  { name: "HTML", badge: htmlBadge, alt: "Badge da linguagem HTML" },
  { name: "CSS", badge: cssBadge, alt: "Badge da linguagem CSS" },
  { name: "JavaScript", badge: jsBadge, alt: "Badge da linguagem JavaScript" },
  { name: "React", badge: reactBadge, alt: "Badge da biblioteca React" },
  { name: "Java", badge: javaBadge, alt: "Badge da linguagem Java" },
];

function AboutSection() {
  return (
    <section id="about">
      <div className="about-content">
        <img
          className="img-about"
          src={sybillaProfile}
          alt="Sybilla Coppi Profile"
        />
        <div className="about-text">
          <h2>Sybilla Coppi</h2>
          <p>
            Formada em Análise e Desenvolvimento de Sistemas pela PUCPR (2025)
          </p>
          <p>
            Tenho grande interesse em explorar e dominar novas tecnologias,
            buscando sempre aplicar esse conhecimento em projetos práticos e
            desafiadores.
          </p>
          <p>
            Sou proativa na busca por soluções eficientes e estou comprometida
            em evoluir constantemente como programadora, adotando as melhores
            práticas de desenvolvimento para garantir a entrega de sistemas de
            qualidade, seguros e atualizados.
          </p>

          <h3>Hard Skills</h3>
          <div className="skills-container">
            {hardSkills.map((skill, index) => (
              <div key={index} className="skill-badge">
                <img src={skill.badge} alt={skill.alt} />
                <p>{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
