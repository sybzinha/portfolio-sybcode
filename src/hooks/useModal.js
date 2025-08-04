import { useState } from "react";

/**
 * Custom hook para gerenciar o estado de um modal.
 * Retorna o estado de abertura, a função para abrir e fechar o modal,
 * além do estado do projeto e imagem atual.
 */
function useModal() {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openModal = (project, imageIndex) => {
    setCurrentProject(project);
    setCurrentImageIndex(imageIndex);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === currentProject.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? currentProject.images.length - 1 : prevIndex - 1
    );
  };

  return {
    modalOpen,
    currentProject,
    currentImageIndex,
    openModal,
    closeModal,
    nextImage,
    prevImage,
  };
}

export default useModal;
