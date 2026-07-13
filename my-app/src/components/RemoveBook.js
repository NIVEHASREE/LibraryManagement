import React, { useEffect, useState } from "react";
import "../Common.css";

const RemoveBooks = () => {
  const [books, setBooks] = useState([]);
  const [removeOption, setRemoveOption] = useState("id"); // 'id' or 'name'
  const [inputValue, setInputValue] = useState("");
  const [removedBooks, setRemovedBooks] = useState([]);
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    fetch("http://127.0.0.1:8000/books")
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error("Error fetching books:", error));
  };

  const handleRemoveBook = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setIsRemoving(true);
    
    const endpoint = removeOption === "id" 
      ? `http://127.0.0.1:8000/remove_book_by_id/${inputValue}`
      : `http://127.0.0.1:8000/remove_book_by_name/${encodeURIComponent(inputValue)}`;

    fetch(endpoint, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) throw new Error("Book not found");
        return response.json();
      })
      .then((data) => {
        setRemovedBooks([...removedBooks, data]);
        fetchBooks();
        setInputValue("");
      })
      .catch((error) => {
        console.error("Error removing book:", error);
        alert(`Error: ${error.message}`);
      })
      .finally(() => {
        setIsRemoving(false);
      });
  };

  const handleRemoveAnother = () => {
    setInputValue("");
    setRemovedBooks([]);
  };

  return (
    <div className="app-container">
      <h1 className="hero-title">Remove Books</h1>

      {/* Remove Book Form */}
      <form onSubmit={handleRemoveBook} className="actions-grid">
        <div className="remove-options">
          <label>
            <input
              type="radio"
              name="removeOption"
              value="id"
              checked={removeOption === "id"}
              onChange={() => setRemoveOption("id")}
            />
            Remove by ID
          </label>
          <label>
            <input
              type="radio"
              name="removeOption"
              value="name"
              checked={removeOption === "name"}
              onChange={() => setRemoveOption("name")}
            />
            Remove by Name
          </label>
        </div>

        <input
          type={removeOption === "id" ? "number" : "text"}
          placeholder={removeOption === "id" ? "Enter Book ID" : "Enter Book Title"}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          required
          className="search-input"
        />

        <button 
          type="submit" 
          className="my-library-btn danger-btn"
          disabled={isRemoving}
        >
          {isRemoving ? "Removing..." : "Remove Book"}
        </button>

        {removedBooks.length > 0 && (
          <button
            type="button"
            onClick={handleRemoveAnother}
            className="my-library-btn secondary-btn"
          >
            Remove Another Book
          </button>
        )}
      </form>

      {/* Display Removed Books Confirmation */}
      {removedBooks.length > 0 && (
        <div className="removal-confirmation">
          <h3>Successfully Removed:</h3>
          <ul className="books-list">
            {removedBooks.map((book) => (
              <li key={book.book_id} className="book-row removed-book">
                <span className="book-title">{book.title}</span>
                <span className="book-author">Author: {book.author}</span>
                <span className="book-id">ID: {book.book_id}</span>
                <span className="availability removed">Removed</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Display Current Books */}
      <h2>Current Books in Library</h2>
      <ul className="books-list">
        {books.map((book) => (
          <li key={book.book_id} className="book-row">
            <span className="book-title">{book.title}</span>
            <span className="book-author">Author: {book.author}</span>
            <span className="book-id">ID: {book.book_id}</span>
            <span className="book-count">Count: {book.count}</span>
            <span
              className={`availability ${
                book.available ? "available" : "rented"
              }`}
            >
              {book.available ? "Available" : "Rented"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RemoveBooks;