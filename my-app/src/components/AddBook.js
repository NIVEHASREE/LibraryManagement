import React, { useEffect, useState } from "react";
import "../Common.css";

const AddBook = () => {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [count, setCount] = useState("");
  const [author, setAuthor] = useState("");
  const [bookId, setBookId] = useState(""); // Book ID state

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    fetch("http://127.0.0.1:8000/books")
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error("Error fetching books:", error));
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    fetch("http://127.0.0.1:8000/add_book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId:parseInt(bookId), title, author, count: parseInt(count) }), // Send author as a string
    })
      .then((response) => response.json())
      .then(() => {
        fetchBooks();
        setTitle("");
        setAuthor("");
        setCount("");
      })
      .catch((error) => console.error("Error adding book:", error));
  };

  return (
    <div className="app-container">
      <h1 className="hero-title">Library Books</h1>

      {/* Add Book Form */}
      <form onSubmit={handleAddBook} className="actions-grid">
        <input
          type="number"
          placeholder="Book Id (optional)"
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          className="search-input"
        />
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="search-input"
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          className="search-input"
        />
        <input
          type="number"
          placeholder="Count"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          required
          className="search-input"
        />
        <button type="submit" className="my-library-btn">
          Add Book
        </button>
      </form>

      {/* Display Books */}
      <ul className="books-list">
        {books.map((book) => (
          <li key={book.book_id} className="book-row">
            <span className="book-title">{book.title}</span>
            <span className="book-author">Author: {book.author}</span>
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

export default AddBook;



/*const Home = ()=> {
  return (
    <div className="home-container">
      
      <div className="hero">
        <h1>Welcome to Our Website</h1>
        <p>Discover amazing features and seamless experiences tailored just for you.</p>
        <button className="get-started-btn">Get Started</button>
      </div>

      <div className="features">
        {["Fast", "Reliable", "User-Friendly"].map((feature) => (
          <div key={feature} className="feature-card">
            <h3>{feature}</h3>
            <p>Experience the best performance with {feature.toLowerCase()} solutions.</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;*/


/*import React from "react";
import { Button, Card, CardGroup, Image } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import * as Images from '../images';

const HomePage = () => {
    return (
      <div style={{ backgroundColor: "#f8f9fa", padding: "20px", border: "2px solid #ddd", borderRadius: "8px" }}>
        <h1 className="mb-5">Welcome to the Book Store</h1>
        <h3>Online Shop!</h3>
        
        <Image 
          src={img1} 
          alt="Welcome" 
          fluid 
          className="mb-4 rounded"
          border="2px solid #ddd"
        />
  
        <div className="mt-4">
          <CardGroup>
            <Card className="card" style={{ width: '18rem', margin: '10px'}}>
                <Card.Img variant="top" src={Images.img1} />
                <Card.Body>
                <Card.Title>Book Products</Card.Title>
                <Card.Text>
                    Check out our Book products!
                </Card.Text>
                <Button href="/products-page" variant="secondary">Book Products</Button>
                </Card.Body>
            </Card>
            <Card className="card" style={{ width: '18rem', margin: '10px' }}>
                <Card.Img variant="top" src={Images.img1} />
                <Card.Body>
                <Card.Title>Kitchen Products</Card.Title>
                <Card.Text>
                    Check out our kitchen products!
                </Card.Text>
                <Button href="/products-page" variant="secondary">Kitchen Products</Button>
                </Card.Body>
            </Card>
            <Card className="card" style={{ width: '18rem', margin: '10px' }}>
                <Card.Img variant="top" src={Images.img1} />
                <Card.Body>
                <Card.Title>Techy Toys</Card.Title>
                <Card.Text>
                    Check out our techy toys!
                </Card.Text>
                <Button href="/products-page" variant="secondary">Techy Toys</Button>
                </Card.Body>
            </Card>
          </CardGroup>
        </div>
        <div className="d-grid gap-2">
            <Button href="/products-page" variant="primary" size="lg" className="btn shadow-lg mb-4 mt-5">Shop Now</Button>
        </div>
      </div>
    );
  };
  
  export default HomePage;*/