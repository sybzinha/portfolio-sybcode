import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import project1Data from "../../data/project1.js";
import useModal from "../../hooks/useModal.js";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./CustomSwiperStyles.css";
import "./ProjectSection.css";

// Combina os dados de todos os projetos em um único array para o loop
const projectsData = [project1Data];

function ProjectsSection() {
  const {
    modalOpen,
    currentProject,
    currentImageIndex,
    openModal,
    closeModal,
    nextImage,
    prevImage,
  } = useModal();

  return (
    <section id="projects">
      <h2 className="section-title" data-aos="fade-up" data-aos-duration="1000">
        Meus Projetos
      </h2>

      <p
        className="section-subtitle"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        E, por falar em projetos, este próprio{" "}
        <span className="project-highlight">portfólio pessoal</span> foi
        desenvolvido do zero por mim, com o objetivo de demonstrar minhas
        habilidades em <strong>React</strong>, <strong>JavaScript</strong>,{" "}
        <strong>CSS</strong>, <strong>Spline</strong> e{" "}
        <strong>Swiper.js</strong>.
      </p>

      <div className="projects-list-simple">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="project-item-simple"
            data-aos="fade-up"
            data-aos-duration="1200"
          >
            <h3>{project.title}</h3>
            <Swiper
              modules={[Navigation, Pagination]}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              loop={true}
            >
              {project.images.map((image, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    style={{
                      width: "100%",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                    onClick={() => openModal(project, index)}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            <p>{project.description}</p>
            <div className="project-links-simple">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-project-simple"
              >
                Ver Projeto
              </a>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && currentProject && (
        <div className="image-modal-overlay" onClick={closeModal}>
          <div
            className="image-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentProject.images[currentImageIndex].src}
              alt={currentProject.images[currentImageIndex].alt}
              className="image-modal-img"
            />
            {currentProject.images.length > 1 && (
              <>
                <button className="modal-button modal-prev" onClick={prevImage}>
                  &lt;
                </button>
                <button className="modal-button modal-next" onClick={nextImage}>
                  &gt;
                </button>
              </>
            )}
            <span className="image-modal-close" onClick={closeModal}>
              &times;
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
