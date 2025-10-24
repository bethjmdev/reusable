import React, { useState } from 'react';
import SearchBar from './SearchBar';

export default function SearchPage() {
  const [results, setResults] = useState([]);

  const handleSearch = async (query) => {
    try {
      const response = await fetch(`/api/items?query=${encodeURIComponent(query)}`);
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  return (
    <div>
      <SearchBar placeholder="Search items..." onSearch={handleSearch} />
      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
