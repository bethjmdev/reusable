import React from "react";

// Component to delete a post
function DeletePost({ apiUrl, id, onDelete }) {
  // Function to handle delete
  const handleDelete = async () => {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" }); // DELETE request
    onDelete(id); // Notify parent to remove from state
  };

  return <button onClick={handleDelete}>Delete</button>;
}

export default DeletePost;
