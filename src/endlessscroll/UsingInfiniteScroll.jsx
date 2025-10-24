import React, { useState } from "react";
import ReusableInfiniteScroll from "./ReusableInfiniteScroll";

// Real list of items (for example, products or names)
const ALL_ITEMS = [
  "Apple", "Banana", "Orange", "Grapes", "Strawberry",
  "Blueberry", "Mango", "Peach", "Cherry", "Pineapple",
  "Watermelon", "Kiwi", "Lemon", "Lime", "Papaya",
  "Pear", "Plum", "Raspberry", "Cantaloupe", "Apricot",
  "Blackberry", "Fig", "Guava", "Lychee", "Pomegranate",
  "Tangerine", "Coconut", "Dragonfruit", "Passionfruit", "Mulberry"
];

function UsingInfiniteScroll() {
  // Start with first 5 items
  const [items, setItems] = useState(ALL_ITEMS.slice(0, 5));
  const [hasMore, setHasMore] = useState(true);

  // Function to load more items
  const loadMore = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentLength = items.length;
        const moreItems = ALL_ITEMS.slice(currentLength, currentLength + 5);
        setItems((prev) => [...prev, ...moreItems]);

        if (items.length + moreItems.length >= ALL_ITEMS.length) setHasMore(false);

        resolve();
      }, 500); // simulate network delay
    });
  };

  return (
    <div>
      <h2>Fruits List</h2>
      <ReusableInfiniteScroll loadMore={loadMore} hasMore={hasMore}>
        {items.map((item, index) => (
          <div key={index} style={{ padding: "5px", borderBottom: "1px solid #ccc" }}>
            {item}
          </div>
        ))}
      </ReusableInfiniteScroll>
    </div>
  );
}

export default UsingInfiniteScroll;
