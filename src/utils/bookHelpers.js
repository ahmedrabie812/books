// This file stores helper functions used by App.jsx and components.
// Helpers keep the UI files focused on rendering and make logic easier to reuse.

// This function returns unique categories from all books.
// We also include base categories so the sidebar is stable for beginners.
export function buildCategories(books, baseCategories) {
  const dynamicCategories = books.map((book) => book.category);
  return Array.from(new Set([...baseCategories, ...dynamicCategories]));
}

// This function filters books by selected category.
// If "All Books" is selected, no filtering is applied.
export function filterBooksByCategory(books, selectedCategory) {
  if (selectedCategory === "All Books") {
    return books;
  }

  return books.filter((book) => book.category === selectedCategory);
}

// This function groups books by category for section-based display.
export function groupBooksByCategory(books) {
  return books.reduce((groups, book) => {
    if (!groups[book.category]) {
      groups[book.category] = [];
    }
    groups[book.category].push(book);
    return groups;
  }, {});
}
