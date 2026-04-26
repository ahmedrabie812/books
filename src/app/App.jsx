import { useState } from "react";
import Sidebar from "../components/layout/Sidebar.jsx";
import AddBookForm from "../components/forms/AddBookForm.jsx";
import BookList from "../components/books/BookList.jsx";
import TestingPage from "../components/testing/TestingPage.jsx";
import { defaultBooks, defaultCategories } from "../data/books.js";
import { buildCategories, filterBooksByCategory } from "../utils/bookHelpers.js";

// This component is the main container of the Book Library System.
// useState is used here to store all books and selected category for filtering.

function App() {
  const [books, setBooks] = useState(defaultBooks);
  const [selectedCategory, setSelectedCategory] = useState("All Books");
  const [activePage, setActivePage] = useState("library");

  // Categories are built from default categories + current book categories.
  const categories = buildCategories(books, defaultCategories);

  // This variable stores the books visible to the user based on selected category.
  const visibleBooks = filterBooksByCategory(books, selectedCategory);

  // This function handles adding a new book to state.
  function handleAddBook(newBookData) {
    const newBook = {
      id: Date.now(),
      ...newBookData
    };

    setBooks((previousBooks) => [...previousBooks, newBook]);
  }

  // This function handles deleting a book by id.
  function handleDeleteBook(bookId) {
    setBooks((previousBooks) => previousBooks.filter((book) => book.id !== bookId));
  }

  return (
    <div className="app-layout">
      <Sidebar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        activePage={activePage}
        onSelectPage={setActivePage}
      />

      <main className="content-area">
        {activePage === "library" ? (
          <>
            <header className="app-header">
              <h1>Book Library System</h1>
              <p>A simple React dashboard to learn state, props, and component structure.</p>
            </header>

            <AddBookForm categories={categories} onAddBook={handleAddBook} />

            <BookList
              books={visibleBooks}
              selectedCategory={selectedCategory}
              onDeleteBook={handleDeleteBook}
            />
          </>
        ) : (
          <TestingPage />
        )}
      </main>
    </div>
  );
}

export default App;
