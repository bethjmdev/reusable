import React, { useEffect, useState } from "react";

// Main component for CRUD example
function ApiCrudExample() {
  // State: list of posts
  const [posts, setPosts] = useState([]);

  // State: input for creating new post
  const [newPostTitle, setNewPostTitle] = useState("");

  // State: which post is being edited
  const [editPostId, setEditPostId] = useState(null);

  // State: input for editing a post
  const [editPostTitle, setEditPostTitle] = useState("");

  // API URL
  const API_URL = "https://jsonplaceholder.typicode.com/posts";

  // READ: Fetch posts from API
  const fetchPosts = async () => {
    // Make GET request to API
    const response = await fetch(API_URL);

    // Convert response to JSON
    const data = await response.json();

    // Save first 10 posts in state
    setPosts(data.slice(0, 10));
  };

  // Run once when component mounts
  useEffect(() => {
    fetchPosts(); // Call fetchPosts to load initial data
  }, []);

  // CREATE: Add a new post
  const addPost = async () => {
    // Make POST request with new post data
    const response = await fetch(API_URL, {
      method: "POST", // HTTP method
      body: JSON.stringify({
        title: newPostTitle, // Title from input
        body: "This is a new post", // Hardcoded body
        userId: 1 // Example userId
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8", // Required header for JSON
      },
    });

    // Convert response to JSON
    const data = await response.json();

    // Add new post to the top of the posts list
    setPosts([data, ...posts]);

    // Clear input field
    setNewPostTitle("");
  };

  // UPDATE: Edit a post
  const updatePost = async (id) => {
    // Make PUT request with updated data
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify({
        id, // ID of post to update
        title: editPostTitle, // New title from input
        body: "Updated content", // Hardcoded updated body
        userId: 1
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    });

    // Convert response to JSON
    const data = await response.json();

    // Replace the updated post in state
    setPosts(posts.map(post => (post.id === id ? data : post)));

    // Reset edit states
    setEditPostId(null);
    setEditPostTitle("");
  };

  // DELETE: Remove a post
  const deletePost = async (id) => {
    // Make DELETE request
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    // Remove post from state
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <div>
      <h2>CRUD Example</h2>

      {/* CREATE UI */}
      <div>
        <input
          type="text"
          placeholder="New post title"
          value={newPostTitle} // Bind input to state
          onChange={(e) => setNewPostTitle(e.target.value)} // Update state on change
        />
        <button onClick={addPost}>Add Post</button> {/* Call addPost on click */}
      </div>

      <hr />

      {/* READ / LIST */}
      {posts.map((post) => (
        <div
          key={post.id}
          style={{ border: "1px solid #ccc", padding: "5px", marginBottom: "5px" }}
        >
          {editPostId === post.id ? (
            <>
              {/* EDIT UI */}
              <input
                value={editPostTitle} // Bind edit input
                onChange={(e) => setEditPostTitle(e.target.value)} // Update edit state
              />
              <button onClick={() => updatePost(post.id)}>Save</button> {/* Save changes */}
              <button onClick={() => setEditPostId(null)}>Cancel</button> {/* Cancel edit */}
            </>
          ) : (
            <>
              {/* READ UI */}
              <h4>{post.title}</h4>
              <button
                onClick={() => {
                  setEditPostId(post.id); // Start editing this post
                  setEditPostTitle(post.title); // Pre-fill input with current title
                }}
              >
                Edit
              </button>
              <button onClick={() => deletePost(post.id)}>Delete</button> {/* Delete post */}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ApiCrudExample;
