import React from "react";

// Reusable navigation bar component
// Props:
// - links: array of { label, href } objects
// - brand: optional brand/logo text
function NavBar({ links = [], brand = "" }) {
  return (
    <nav style={{ display: "flex", padding: "10px", backgroundColor: "#eee", alignItems: "center" }}>
      {/* Brand/logo on the left */}
      <div style={{ marginRight: "auto", fontWeight: "bold" }}>
        {brand}
      </div>

      {/* Map through links array to render each link */}
      {links.map((link, index) => (
        <a
          key={index}                   // Unique key for React list
          href={link.href}              // URL of the link
          style={{ marginLeft: "15px" }} // Spacing between links
        >
          {link.label}                  // Display link text
        </a>
      ))}
    </nav>
  );
}

export default NavBar;
