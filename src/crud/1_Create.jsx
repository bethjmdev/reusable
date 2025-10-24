import React, { useState } from "react";

// Component to create a new post
function CreatePost({ apiUrl, onAdd }) {
  // State to store input value
  const [title, setTitle] = useState("");

  // Function to handle adding a new post
  const handleAdd = async () => {
    // Make POST request to API
    const response = await fetch(apiUrl, {
      method: "POST", // HTTP method
      body: JSON.stringify({
        title,           // Title from input
        body: "New post body", // Hardcoded body
        userId: 1        // Example userId
      }),
      headers: { "Content-type": "application/json; charset=UTF-8" } // JSON header
    });

    // Convert response to JSON
    const data = await response.json();

    // Notify parent component with new post
    onAdd(data);

    // Clear input field
    setTitle("");
  };

  return (
    <div>
      {/* Input for post title */}
      <input
        type="text"
        placeholder="New post title"
        value={title} // Bind to state
        onChange={(e) => setTitle(e.target.value)} // Update state on change
      />
      {/* Button to trigger handleAdd */}
      <button onClick={handleAdd}>Add Post</button>
    </div>
  );
}

export default CreatePost;
