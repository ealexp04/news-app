import { createContext, useState } from "react";

// 1. Create the context object
export const BookmarksContext = createContext({
  ids: [],                 // array of bookmarked news IDs
  addBookmark: (id) => {}, // function placeholder
  removeBookmark: (id) => {},
});

// 2. Create the provider component
function BookmarksContextProvider({ children }) {
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  // Add a news item to bookmarks
  function addBookmark(id) {
    setBookmarkedIds((currentIds) => [...currentIds, id]);
  }

  // Remove a news item from bookmarks
  function removeBookmark(id) {
    setBookmarkedIds((currentIds) =>
      currentIds.filter((newsId) => newsId !== id)
    );
  }

  // The value shared across the entire app
  const value = {
    ids: bookmarkedIds,
    addBookmark: addBookmark,
    removeBookmark: removeBookmark,
  };

  return (
    <BookmarksContext.Provider value={value}>
      {children}
    </BookmarksContext.Provider>
  );
}

export default BookmarksContextProvider;
