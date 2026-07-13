import React, { useState } from 'react';
import { Library, Search, BookOpen } from 'lucide-react';
import '../App.css';

const UserHome = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo-section">
            <Library className="logo-icon" />
            <h1 className="app-title">LibraryHub</h1>
          </div>
          
          <div className="search-section">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search books, authors, or categories..."
              value={searchQuery}
              onChange={handleSearch}
              className="search-input"
            />
          </div>

          <button className="my-library-btn">
            <BookOpen className="btn-icon" />
            <span>My Library</span>
          </button>
        </div>
      </nav>

      <main className="main-content">
        <section className="hero-section">
          <h2 className="hero-title">Welcome Back, Reader!</h2>
          <p className="hero-subtitle">
            Explore a wide collection of books, track your borrowed books, and enjoy reading!
          </p>
        </section>

        {/* Borrowed Books Section */}
        <section className="borrowed-books">
          <h3 className="section-title">Your Borrowed Books</h3>
          <div className="books-grid">
            {/* Ideally, dynamically render borrowed books */}
            {[
              {
                title: 'The Hobbit',
                author: 'J.R.R. Tolkien',
                cover: 'https://images.unsplash.com/photo-1588776814546-61b2c9366fbd?auto=format&fit=crop&w=800&q=80',
                dueDate: 'April 5, 2025'
              },
              {
                title: 'Pride and Prejudice',
                author: 'Jane Austen',
                cover: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80',
                dueDate: 'March 30, 2025'
              }
            ].map((book, index) => (
              <div key={index} className="book-card">
                <img src={book.cover} alt={book.title} className="book-cover" />
                <div className="book-info">
                  <h4 className="book-title">{book.title}</h4>
                  <p className="book-author">{book.author}</p>
                  <p className="due-date">Due: {book.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended Books */}
        <section className="recent-books">
          <h3 className="section-title">Recommended for You</h3>
          <div className="books-grid">
            {[
              {
                title: 'Sapiens',
                author: 'Yuval Noah Harari',
                cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80'
              },
              {
                title: 'The Alchemist',
                author: 'Paulo Coelho',
                cover: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80'
              }
            ].map((book, index) => (
              <div key={index} className="book-card">
                <img src={book.cover} alt={book.title} className="book-cover" />
                <div className="book-info">
                  <h4 className="book-title">{book.title}</h4>
                  <p className="book-author">{book.author}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default UserHome;
