import postMovie from "../assets/images/project1/post-movie.png";
import getAllMovie from "../assets/images/project1/get-all-movie.png";
import patchRatingMovie from "../assets/images/project1/patch-rating-movie.png";
import feedbackUpdate from "../assets/images/project1/feedback-update.png";
import feedbackDelete from "../assets/images/project1/feedback-delete.png";

const project1Data = {
  id: 1,
  title: 'Lista dos "Meus filmes assistidos"',
  description:
    "Desenvolvimento de uma aplicação web full-stack para gerenciar filmes assistidos. Construído com React (frontend) e Spring Boot (backend), o projeto permite adicionar, avaliar e organizar filmes(CRUD), buscando dados detalhados através da API do TMDb.",
  images: [
    { src: postMovie, alt: "POST" },
    { src: getAllMovie, alt: "GET all" },
    { src: patchRatingMovie, alt: "PATCH by id" },
    { src: feedbackUpdate, alt: "PATCH feedback 200" },
    { src: feedbackDelete, alt: "DELETE feedback 200" },
  ],
  link: "https://github.com/sybzinha/watched-movies-project",
};

export default project1Data;
