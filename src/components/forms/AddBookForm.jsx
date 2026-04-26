import { useState } from "react";

// This component is responsible for adding a new book.
// useState is used here to store form input values and validation messages.

function AddBookForm({ categories, onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState(categories[0] || "");
  const [error, setError] = useState("");
  const isFormValid = Boolean(title.trim() && author.trim() && category.trim());

  // This function handles adding a new book after basic validation.
  function handleSubmit(event) {
    event.preventDefault();

    if (!isFormValid) {
      setError("Please fill in all fields before adding a book.");
      return;
    }

    onAddBook({
      title: title.trim(),
      author: author.trim(),
      category: category.trim()
    });

    setTitle("");
    setAuthor("");
    setCategory(categories[0] || "");
    setError("");
  }

  return (
    <section className="form-section">
      <h2>Add New Book</h2>
      <form className="book-form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span className="field-label">Book title</span>
          <input
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setError("");
            }}
            placeholder="Enter book title"
          />
        </label>

        <label className="form-field">
          <span className="field-label">Author name</span>
          <input
            type="text"
            value={author}
            onChange={(event) => {
              setAuthor(event.target.value);
              setError("");
            }}
            placeholder="Enter author name"
          />
        </label>

        <label className="form-field form-field-full">
          <span className="field-label">Category</span>
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setError("");
            }}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="primary-button" disabled={!isFormValid}>
          Add Book
        </button>
      </form>
    </section>
  );
}

export default AddBookForm;
