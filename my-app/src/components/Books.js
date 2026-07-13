import React, { useEffect, useState } from "react";
import "../Common.css";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/books");
      if (!response.ok) {
        throw new Error("Failed to fetch books");
      }
      const data = await response.json();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="app-container">
        <h1 className="hero-title">Library Books</h1>
        <div className="loading-spinner">Loading books...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <h1 className="hero-title">Library Books</h1>
        <div className="error-message">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <h1 className="hero-title">Library Books</h1>
      
      <div className="books-table-container">
        <table className="books-table">
          <thead>
            <tr>
              <th className="table-header">ID</th>
              <th className="table-header">Title</th>
              <th className="table-header">Author</th>
              <th className="table-header">Count</th>
              <th className="table-header">Status</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.book_id} className="book-row">
                <td className="book-id">{book.book_id}</td>
                <td className="book-title">{book.title}</td>
                <td className="book-author">{book.author}</td>
                <td className="book-count">{book.count}</td>
                <td className={`availability ${book.available ? "available" : "rented"}`}>
                  {book.available ? "Available" : "Rented"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Books;