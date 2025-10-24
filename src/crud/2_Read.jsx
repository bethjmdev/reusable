import React, { useEffect, useState } from "react";

// Component to read and display posts
function ReadPosts({ apiUrl, onEdit, onDelete }) {
  // State to store posts
  const [posts, setPosts] = useState([]);

  // Function to fetch posts from API
  const fetchPosts = async () => {
    const response = await fetch(apiUrl); // GET request
    const data = await response.json(); // Parse JSON
    setPosts(data.slice(0, 10)); // Take first 10 posts
  };

  // Fetch posts when component mounts or apiUrl changes
  useEffect(() => {
    fetchPosts();
  }, [apiUrl]);

  return (
    <div>
      {/* Render list of posts */}
      {posts.map((post) => (
        <div
          key={post.id}
          style={{ border: "1px solid #ccc", padding: "5px", marginBottom: "5px" }}
        >
          <h4>{post.title}</h4>
          {/* Edit button triggers parent callback */}
          <button onClick={() => onEdit(post)}>Edit</button>
          {/* Delete button triggers parent callback */}
          <button onClick={() => onDelete(post.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ReadPosts;
