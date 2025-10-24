import React from "react";
import NavBar from "./Navbar";

function UsingNavbar() {
  // Define links for the navigation bar
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "/blog" }
  ];

  return (
    <div>
      {/* Render reusable NavBar component */}
      <NavBar
        brand="MySite"   // Optional brand/logo text
        links={navLinks} // Pass array of links
      />

      <div style={{ padding: "20px" }}>
        <h1>Welcome to MySite!</h1>
        <p>This is an example page using a reusable NavBar component.</p>
      </div>
    </div>
  );
}

export default UsingNavbar;
