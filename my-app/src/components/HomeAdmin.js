import React, { useState } from 'react';
import { Library, Search, PlusCircle, Trash2, BookOpen, RefreshCw } from 'lucide-react';
import '../App.css';
import { useNavigate } from 'react-router-dom';

const Home = () =>{
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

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

          <button className="my-library-btn" onClick={() => navigate("/library")}>
            <BookOpen className="btn-icon" />
            <span>Library</span>
          </button>
        </div>
      </nav>

      <main className="main-content">
        <section className="hero-section">
          <h2 className="hero-title">Welcome to Your Digital Library</h2>
          <p className="hero-subtitle">
            Manage your collection with ease. Add, remove, and track your books all in one place.
          </p>
        </section>

        <section className="stats-grid">
          {[
            { label: 'Total Books', value: '1,234', color: 'blue' },
            { label: 'Active Readers', value: '421', color: 'green' },
            { label: 'Categories', value: '25', color: 'purple' }
          ].map((stat, index) => (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </section>

        <section className="actions-grid">
          {[
            { icon: PlusCircle, label: 'Add Books', color: 'green', onClick:()=>navigate("/AddBook")},
            { icon: Trash2, label: 'Remove Books', color: 'red', onClick:() => navigate("/remove-book") },
            { icon: BookOpen, label: 'Rental status', color: 'blue' },
            { icon: RefreshCw, label: 'Update Books', color: 'orange', onClick:() => navigate("/update-book")}
          ].map((action, index) => (
            <button key={index} className={`action-btn ${action.color}`} onClick={action.onClick}>
              <action.icon className="action-icon" />
              <span>{action.label}</span>
            </button>
          ))}
        </section>

        <section className="recent-books">
          <h3 className="section-title">Recently Added Books</h3>
          <div className="books-grid">
            {[
              {
                title: 'The Great Gatsby',
                author: 'F. Scott Fitzgerald',
                cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80'
              },
              {
                title: 'To Kill a Mockingbird',
                author: 'Harper Lee',
                cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80'
              },
              {
                title: '1984',
                author: 'George Orwell',
                cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80'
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

export default Home;