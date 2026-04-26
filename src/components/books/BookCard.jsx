// This component is responsible for rendering one single book card.
// It receives book data and a delete handler from the parent component.

function BookCard({ book, onDeleteBook }) {
  return (
    <article className="book-card">
      <h4>{book.title}</h4>
      <p>
        <strong>Author:</strong> {book.author}
      </p>
      <p>
        <strong>Category:</strong> {book.category}
      </p>
      <button type="button" className="danger-button" onClick={() => onDeleteBook(book.id)}>
        Delete
      </button>
    </article>
  );
}

export default BookCard;
