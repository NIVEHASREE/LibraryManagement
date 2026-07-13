import React, { useState } from "react";
import "../Common.css";

const UpdateBook = () => {
  const [titleQuery, setTitleQuery] = useState("");
  const [book, setBook] = useState(null);
  const [field, setField] = useState("title");
  const [newValue, setNewValue] = useState("");
  const [countAction, setCountAction] = useState("add");

  const handleFetchBook = (e) => {
    e.preventDefault();
    fetch("http://127.0.0.1:8000/books")
      .then((res) => res.json())
      .then((data) => {
        const match = data.find((b) => b.title.toLowerCase() === titleQuery.toLowerCase());
        if (match) {
          setBook(match);
        } else {
          alert("Book not found!");
          setBook(null);
        }
      });
  };

  const handleUpdateField = (e) => {
    e.preventDefault();
    if (!book) return;

    const url = new URL("http://127.0.0.1:8000/update_book");
    url.searchParams.append("book_id", book.book_id);

    const body = {};

    if (field === "count") {
      const number = parseInt(newValue);
      if (isNaN(number) || number < 0) {
        alert("Please enter a valid number");
        return;
      }

      const updatedCount =
        countAction === "add" ? book.count + number : Math.max(book.count - number, 0);

      body.count = updatedCount;
    } else {
      body[field] = newValue;
    }

    fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || data.error);
        setBook(null);
        setTitleQuery("");
        setNewValue("");
        setCountAction("add");
      });
  };

  return (
    <div className="app-container">
      <h2 className="hero-title">Update a Book Field</h2>

      <form onSubmit={handleFetchBook} className="actions-grid">
        <input
          type="text"
          placeholder="Enter Book Title"
          value={titleQuery}
          onChange={(e) => setTitleQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="my-library-btn">Fetch Book</button>
      </form>

      {book && (
        <div className="card update-form">
          <p><strong>Book Found:</strong> #{book.book_id} - {book.title} by {book.author}</p>
          <form onSubmit={handleUpdateField} className="actions-grid">
            <select
              value={field}
              onChange={(e) => setField(e.target.value)}
              className="search-input"
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="count">Count</option>
            </select>

            {field === "count" && (
              <div className="actions-grid">
                <label>
                  <input
                    type="radio"
                    value="add"
                    checked={countAction === "add"}
                    onChange={(e) => setCountAction(e.target.value)}
                  />
                  Add Books
                </label>
                <label>
                  <input
                    type="radio"
                    value="remove"
                    checked={countAction === "remove"}
                    onChange={(e) => setCountAction(e.target.value)}
                  />
                  Remove Books
                </label>
              </div>
            )}

            <input
              type={field === "count" ? "number" : "text"}
              placeholder={field === "count" ? "Enter count" : `New ${field}`}
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              className="search-input"
            />

            <button type="submit" className="my-library-btn">Update</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default UpdateBook;
