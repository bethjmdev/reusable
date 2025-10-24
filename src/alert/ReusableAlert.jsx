import React from "react";

function ReusableAlert({ message, type = "info", onClose }) {
  if (!message) return null;

  return (
    <div>
      <strong>{type.toUpperCase()}: </strong>
      {message}
      {onClose && (
        <button onClick={onClose}>
          Close
        </button>
      )}
    </div>
  );
}

export default ReusableAlert;
