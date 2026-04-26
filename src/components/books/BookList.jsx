import { groupBooksByCategory } from "../../utils/bookHelpers.js";
import BookCard from "./BookCard.jsx";

// This component is responsible for displaying books on the right content area.
// It groups books by category so learners can understand categorized rendering.

function BookList({ books, selectedCategory, onDeleteBook }) {
  // We group books so each category has its own visual section.
  const groupedBooks = groupBooksByCategory(books);
  const groupedEntries = Object.entries(groupedBooks);

  if (books.length === 0) {
    return (
      <section className="list-section">
        <h2>Books</h2>
        <p className="empty-message">
          No books found in <strong>{selectedCategory}</strong>. Try adding a new book.
        </p>
      </section>
    );
  }

  return (
    <section className="list-section">
      <h2>Books</h2>
      {groupedEntries.map(([category, categoryBooks]) => (
        <div key={category} className="category-group">
          <h3>{category}</h3>
          <div className="book-grid">
            {categoryBooks.map((book) => (
              <BookCard key={book.id} book={book} onDeleteBook={onDeleteBook} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default BookList;
