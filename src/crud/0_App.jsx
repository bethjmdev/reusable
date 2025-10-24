import React, { useState } from "react";
import CreatePost from "./CreatePost";
import ReadPosts from "./ReadPosts";
import UpdatePost from "./UpdatePost";

function App() {
  // State to store posts
  const [posts, setPosts] = useState([]);

  // State to track which post is being edited
  const [editingPost, setEditingPost] = useState(null);

  // Configurable API URL
  const API_URL = "https://jsonplaceholder.typicode.com/posts";

  // Add post callback
  const handleAdd = (newPost) => setPosts([newPost, ...posts]);

  // Edit post callback
  const handleEdit = (post) => setEditingPost(post);

  // Update post callback
  const handleUpdate = (updatedPost) => {
    setPosts(posts.map(p => (p.id === updatedPost.id ? updatedPost : p)));
    setEditingPost(null); // Clear editing state
  };

  // Delete post callback
  const handleDelete = (id) => setPosts(posts.filter(p => p.id !== id));

  return (
    <div>
      <h2>CRUD Example with Pseudo-Code</h2>

      {/* CREATE */}
      <CreatePost apiUrl={API_URL} onAdd={handleAdd} />

      {/* READ */}
      <ReadPosts apiUrl={API_URL} onEdit={handleEdit} onDelete={handleDelete} />

      {/* UPDATE */}
      <UpdatePost
        apiUrl={API_URL}
        post={editingPost}
        onUpdate={handleUpdate}
        onCancel={() => setEditingPost(null)}
      />
    </div>
  );
}

export default App;
