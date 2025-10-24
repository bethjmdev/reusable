import React, { useState } from "react";
import Pagination from "./Pagination";

function UsingPagination() {
  // Example list of items (could be API data)
  const items = [
    "Apple", "Banana", "Cherry", "Date", "Elderberry",
    "Fig", "Grape", "Honeydew", "Kiwi", "Lemon",
    "Mango", "Nectarine", "Orange", "Papaya", "Quince",
    "Raspberry", "Strawberry", "Tomato", "Ugli fruit", "Watermelon"
  ];

  const itemsPerPage = 5;           // Number of items per page
  const totalPages = Math.ceil(items.length / itemsPerPage); // Total pages

  const [currentPage, setCurrentPage] = useState(1); // Current page state

  // Compute the items for the current page
  const indexOfLastItem = currentPage * itemsPerPage;      // Last item index
  const indexOfFirstItem = indexOfLastItem - itemsPerPage; // First item index
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem); // Slice list

  return (
    <div style={{ padding: "20px" }}>
      <h2>Paginated List Example</h2>

      {/* Render current page items */}
      <ul>
        {currentItems.map((item, index) => (
          <li key={index}>{item}</li> // Display each item
        ))}
      </ul>

      {/* Render reusable Pagination component */}
      <Pagination
        currentPage={currentPage} // Pass current page
        totalPages={totalPages}   // Pass total pages
        onPageChange={(page) => setCurrentPage(page)} // Update page
      />
    </div>
  );
}

export default UsingPagination;
