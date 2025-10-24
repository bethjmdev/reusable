import React, { useState } from "react";
import FormField from "./FormField";

function UsingForm() {
  // State for form fields
  const [name, setName] = useState("");       // State for name field
  const [email, setEmail] = useState("");     // State for email field
  const [password, setPassword] = useState(""); // State for password field

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    console.log("Form submitted:", { name, email, password }); // Log form values
    // Clear form fields
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div>
      <h2>Reusable Form Example</h2>
      <form onSubmit={handleSubmit}>
        {/* Name input field */}
        <FormField
          label="Name"
          value={name}          // Controlled value
          onChange={setName}    // Update state on change
          placeholder="Enter your name"
        />

        {/* Email input field */}
        <FormField
          label="Email"
          type="email"          // Email type
          value={email}
          onChange={setEmail}
          placeholder="Enter your email"
        />

        {/* Password input field */}
        <FormField
          label="Password"
          type="password"       // Password type
          value={password}
          onChange={setPassword}
          placeholder="Enter password"
        />

        {/* Submit button */}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UsingForm;
