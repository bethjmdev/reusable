import React from "react";

function ReusableModal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div>
      {/* Basic overlay */}
      <div onClick={onClose}>
        Close
      </div>

      {/* Modal content */}
      <div>
        {children}
      </div>
    </div>
  );
}

export default ReusableModal;
