import React from "react";

// Reusable Pagination component
// Props:
// - currentPage: current active page
// - totalPages: total number of pages
// - onPageChange: callback function when page changes
function Pagination({ currentPage, totalPages, onPageChange }) {
  // Generate an array of page numbers [1, 2, ..., totalPages]
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div style={{ display: "flex", marginTop: "20px" }}>
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)} // Decrement page
        disabled={currentPage === 1}                  // Disable if on first page
      >
        Prev
      </button>

      {/* Render each page number */}
      {pages.map((page) => (
        <button
          key={page}                         // Unique key for list
          onClick={() => onPageChange(page)} // Go to this page when clicked
          style={{
            marginLeft: "5px",
            fontWeight: page === currentPage ? "bold" : "normal", // Highlight active page
          }}
        >
          {page} // Display page number
        </button>
      ))}

      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)} // Increment page
        disabled={currentPage === totalPages}         // Disable if on last page
        style={{ marginLeft: "5px" }}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
