import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StudentHome = () => {
  const [availableBooks, setAvailableBooks] = useState([]);
  const [myBooks, setMyBooks] = useState([]);
  const [showRentedBooks, setShowRentedBooks] = useState(false);
  const studentId = 1; // localStorage.getItem('studentId');
  useEffect(() => {
    fetchBooks();
    fetchRentedBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const available = await axios.get('http://localhost:8000/books/available');
      console.log(available)
      setAvailableBooks(available.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const fetchRentedBooks = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/rentals/student/${studentId}`);
      setMyBooks(response.data);
    } catch (error) {
      console.error("Error fetching rented books:", error);
    }
  };

  const handleRent = async () => {
    const confirmRent = window.confirm("Are you sure you want to rent this book?");
    if (!confirmRent) return;

    try {
      await axios.post(
        'http://localhost:8000/rent_book',
        JSON.stringify({ book_id:11, student_id: 1 }),
        { headers: { 'Content-Type': 'application/json' } }
      );
      alert("Book rented successfully!");
      fetchBooks();
      fetchRentedBooks();
    } catch (error) {
      console.error("Error renting book:", error.response?.data || error.message);
    }
  };

  const calculatePenalty = (rentDate) => {
    const due = new Date(rentDate);
    due.setDate(due.getDate() + 15);
    const today = new Date();
    const lateDays = Math.floor((today - due) / (1000 * 60 * 60 * 24));
    return lateDays > 0 ? `₹${lateDays}` : "₹0";
  };

  return (
    <div className="app-container">
      <h2 className="hero-title">Available Books</h2>
      <table className="books-table-container">
        <thead className="table-header">
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {availableBooks.map(book => (
            <tr className="book-row" key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>
                <button className="my-library-btn" onClick={() => handleRent(book.id)}>
                  Rent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        className="my-library-btn"
        style={{ marginTop: '20px' }}
        onClick={() => setShowRentedBooks(prev => !prev)}
      >
        {showRentedBooks ? "Hide My Rented Books" : "Show My Rented Books"}
      </button>

      {showRentedBooks && (
        <div className="rented-books-section" style={{ marginTop: '20px' }}>
          <h3>Your Rented Books</h3>
          {myBooks.length === 0 ? (
            <p>No books rented.</p>
          ) : (
            <table className="books-table-container">
              <thead className="table-header">
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Rent Date</th>
                  <th>Penalty</th>
                </tr>
              </thead>
              <tbody>
                {myBooks.map(book => (
                  <tr key={book.id}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{new Date(book.rent_date).toLocaleDateString()}</td>
                    <td>{calculatePenalty(book.rent_date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentHome;
