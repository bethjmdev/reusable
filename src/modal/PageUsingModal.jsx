import React, { useState } from "react";
import ReusableModal from "./ReusableModal";

function PageUsingModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div>
      <button onClick={openModal}>Open Modal</button>

      <ReusableModal isOpen={isModalOpen} onClose={closeModal}>
        <h2>Modal Title</h2>
        <p>This is some modal content.</p>
        <button onClick={closeModal}>Close</button>
      </ReusableModal>
    </div>
  );
}

export default PageUsingModal;
