import React, { useState, useEffect } from "react";

// Component to update an existing post
function UpdatePost({ apiUrl, post, onUpdate, onCancel }) {
  // State to track edit input
  const [title, setTitle] = useState(post?.title || "");

  // Update state if the post prop changes
  useEffect(() => {
    setTitle(post?.title || "");
  }, [post]);

  // Function to send PUT request to API
  const handleUpdate = async () => {
    const response = await fetch(`${apiUrl}/${post.id}`, {
      method: "PUT", // HTTP PUT method
      body: JSON.stringify({
        id: post.id,
        title,              // Updated title
        body: "Updated body", // Hardcoded updated body
        userId: 1
      }),
      headers: { "Content-type": "application/json; charset=UTF-8" }
    });

    const data = await response.json(); // Parse JSON
    onUpdate(data); // Notify parent with updated post
  };

  if (!post) return null; // Do not render if no post is selected

  return (
    <div>
      {/* Input for editing post title */}
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      {/* Save changes */}
      <button onClick={handleUpdate}>Save</button>
      {/* Cancel editing */}
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
}

export default UpdatePost;
