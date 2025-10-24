import React, { useEffect, useRef, useState } from "react";

/*
Pseudo-code:
1. Create a container ref to track scroll position.
2. Keep track of loading state to prevent multiple simultaneous fetches.
3. Listen for scroll events on the container.
4. When the user scrolls to near the bottom, call `loadMore`.
5. Display children items inside the scroll container.
6. Show "Loading..." while fetching more items.
7. Show "No more items" when there’s nothing left to load.
*/

function ReusableInfiniteScroll({ loadMore, hasMore, children }) {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleScroll = () => {
    if (!containerRef.current || loading || !hasMore) return;

    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;

    // If user scrolled to bottom (or near bottom)
    if (scrollTop + clientHeight >= scrollHeight - 5) {
      setLoading(true);
      loadMore().finally(() => setLoading(false));
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  return (
    <div
      ref={containerRef}
      style={{ height: "300px", overflowY: "auto", border: "1px solid black" }}
    >
      {children}
      {loading && <p>Loading...</p>}
      {!hasMore && <p>No more items</p>}
    </div>
  );
}

export default ReusableInfiniteScroll;
