import React from "react";
import Spline from "@splinetool/react-spline";
import "./HomeSection.css";

function HomeSection() {
  return (
    <section id="home">
      <div className="content">
        <div className="tag-dev">
          <div className="tag">Developer</div>
        </div>

        <h1>
          BACK-END
          <br />
          DEVELOPER
        </h1>
        <p className="description">
          Apaixonada por desafios complexos e por criar soluções back-end que
          fazem a diferença.
        </p>

        <div className="btns">
          <a href="#about" className="btn-about-me">
            Sobre Mim &gt;
          </a>
          <a href="#projects" className="btn-view-projects">
            Ver Projetos &gt;
          </a>
        </div>
      </div>

      <p className="slogan">• Criar • Inovar • Evoluir •</p>
      <Spline
        className="particles"
        scene="https://prod.spline.design/aEvcHO4I0TbLXH-2/scene.splinecode"
      />
    </section>
  );
}

export default HomeSection;
