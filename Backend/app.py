import sqlite3
from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
CORS(app)

def get_db_connection():
    conn = sqlite3.connect('library.db')
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('''
        CREATE TABLE IF NOT EXISTS users (
            user_id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            contact TEXT,
            wallet REAL
        )
    ''')
    cur.execute('''
    CREATE TABLE IF NOT EXISTS students (
        student_id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
    )
    ''')
    cur.execute('''
        CREATE TABLE IF NOT EXISTS books (
            book_id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            author TEXT NOT NULL,
            count INTEGER NOT NULL,
            available INTEGER NOT NULL DEFAULT 0
        )
    ''')
    cur.execute('''
        CREATE TABLE IF NOT EXISTS rentals (
            rental_id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            book_id INTEGER NOT NULL,
            rent_date TEXT NOT NULL,
            due_date TEXT NOT NULL,
            returned INTEGER DEFAULT 0,  -- 0 for not returned, 1 for returned
            FOREIGN KEY (user_id) REFERENCES students(student_id),  -- Assuming 'students' table exists
            FOREIGN KEY (book_id) REFERENCES books(book_id)  -- Assuming 'books' table exists
        )
    ''')
    conn.commit()
    conn.close()

init_db()

@app.route("/student_signup", methods=["POST"])
def student_signup():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return jsonify({"error": "All fields are required"}), 400
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute('SELECT * FROM students WHERE email = ?', (email,))
        existing_user = cur.fetchone()
        if existing_user:
            conn.close()
            return jsonify({"error": "Email already registered"}), 409
        
        # Hash password and insert new user
        hashed_pw = generate_password_hash(password)
        cur.execute('INSERT INTO students (name, email, password) VALUES (?, ?, ?)', (name, email, hashed_pw))
        conn.commit()
        student_id = cur.lastrowid
        conn.close()

        return jsonify({"message": "Signup successful", "student_id": student_id})

    except Exception as e:
        return jsonify({"error": f"An error occurred: {str(e)}"}), 500

@app.route("/student_login", methods=["POST"])
def student_login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")
    print("LOGIN ATTEMPT:", email, password) 
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute('SELECT * FROM students WHERE email = ?', (email,))
    student = cur.fetchone()

    if not student:
        conn.close()
        return jsonify({"error": "Student not found"}), 404
    print("Found student:", dict(student))
    if check_password_hash(student['password'], password):
        conn.close()
        return jsonify({
            "message": "Login successful",
            "student": {
                "id": student["student_id"],
                "name": student["name"],
                "email": student["email"],
                "debug_hashed": student["password"]
            }
        })
    else:
        conn.close()
        return jsonify({"error": "Incorrect password"}), 401

ADMIN_EMAIL = "admin@library.com"
ADMIN_PASSWORD = "admin123"

@app.route("/admin_login", methods=["POST"])
def admin_login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if email == ADMIN_EMAIL and password == ADMIN_PASSWORD:
        return jsonify({"message": "Admin login successful"})
    else:
        return jsonify({"error": "Invalid admin credentials"}), 401


@app.route("/add_user", methods=["POST"])
def add_user():
    data = request.json
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        'INSERT INTO users (name, contact, wallet) VALUES (?, ?, ?)',
        (data.get("name"), data.get("contact"), data.get("wallet", 0))
    )
    conn.commit()
    user_id = cur.lastrowid
    conn.close()
    return jsonify({"message": "User added successfully!", "user_id": user_id})

@app.route("/student_home", methods=["GET"])
def student_home():
    student_id = request.args.get("student_id")  # We will pass the student_id as query param

    # Fetch available books (those that are not rented out)
    conn = get_db_connection()
    cur = conn.cursor()

    # Fetch all available books
    cur.execute('SELECT * FROM books WHERE available = 1')
    books = cur.fetchall()

    # Get rented books for this student
    cur.execute('SELECT b.title, r.due_date FROM rentals r JOIN books b ON r.book_id = b.book_id WHERE r.student_id = ? AND r.returned = 0', (student_id,))
    rented_books = cur.fetchall()

    conn.close()

    return jsonify({
        "available_books": [dict(book) for book in books],
        "rented_books": [{"title": rented["title"], "due_date": rented["due_date"]} for rented in rented_books]
    })

@app.route("/rent_book", methods=["POST"])
def rent_book():
    data = request.get_json(force=True, silent=True)
    print("Received data:", data)  # Debug line

    if not data or 'book_id' not in data or 'student_id' not in data:
        return jsonify({"error": "Missing book_id or student_id"}), 400
    book_id = data.get('book_id')
    student_id = data.get('student_id')
    conn = get_db_connection()
    book = conn.execute('SELECT * FROM books WHERE book_id = ?', (book_id,)).fetchone()
    if not book or book['available'] <= 0:
        return jsonify({"message": "Book not available"}), 400
    
    # Update the book status and reduce availability
    conn.execute('UPDATE books SET count = count - 1 WHERE book_id = ?', (book_id,))
    
    # You can add rental information in a rentals table if necessary
    conn.execute('INSERT INTO rentals (book_id, student_id, rent_date) VALUES (?, ?, ?)', 
                 (book_id, student_id, datetime.now()))
    
    conn.commit()
    conn.close()
    
    return jsonify({"message": "Book rented successfully"}), 200

@app.route("/rentals/student/<int:student_id>", methods=["GET"])
def get_rented_books(student_id):
    conn = get_db_connection()
    rented_books = conn.execute('''
        SELECT b.title, b.author, r.rent_date, r.book_id
        FROM rentals r
        JOIN books b ON r.book_id = b.id
        WHERE r.user_id = ?
    ''', (student_id,)).fetchall()
    conn.close()

    if not rented_books:
        return jsonify({"message": "No rented books found."}), 404

    # Convert rented_books to a list of dictionaries
    books = [{
        "id": book['book_id'],
        "title": book['title'],
        "author": book['author'],
        "rent_date": book['rent_date']
    } for book in rented_books]
    
    return jsonify(books), 200


@app.route("/return_book", methods=["POST"])
def return_book():
    data = request.json
    student_id = data.get("student_id")
    book_id = data.get("book_id")
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        'SELECT * FROM rentals WHERE student_id = ? AND book_id = ? AND returned = 0',
        (student_id, book_id)
    )
    rental = cur.fetchone()
    if not rental:
        conn.close()
        return jsonify({"error": "Book not found or already returned"}), 400
    # Mark the book as returned
    cur.execute('UPDATE rentals SET returned = 1 WHERE rental_id = ?', (rental["rental_id"],))
    # Increment book count and set availability
    cur.execute(
        'UPDATE books SET count = count + 1, available = 1 WHERE book_id = ?',
        (book_id,)
    )
    conn.commit()
    conn.close()
    return jsonify({"message": "Book returned successfully!"})

@app.route("/books/my_books", methods=["GET"])
def my_books():
    student_id = request.args.get("student_id")  # Query parameter for student ID

    conn = get_db_connection()
    cur = conn.cursor()

    # Get all books rented by the student that haven't been returned
    cur.execute(
        'SELECT b.title, r.due_date FROM rentals r JOIN books b ON r.book_id = b.book_id WHERE r.student_id = ? AND r.returned = 0',
        (student_id,)
    )
    rented_books = cur.fetchall()

    conn.close()

    return jsonify({"rented_books": [{"title": rented["title"], "due_date": rented["due_date"]} for rented in rented_books]})

@app.route("/calculate_penalty", methods=["GET"])
def calculate_penalty():
    student_id = request.args.get("student_id")
    conn = get_db_connection()
    cur = conn.cursor()

    # Get all rented books that are overdue
    cur.execute(
        'SELECT r.rental_id, b.title, r.due_date FROM rentals r JOIN books b ON r.book_id = b.book_id WHERE r.student_id = ? AND r.returned = 0',
        (student_id,)
    )
    rented_books = cur.fetchall()

    penalties = []
    for rented in rented_books:
        due_date = datetime.strptime(rented["due_date"], "%Y-%m-%d")
        current_date = datetime.now()

        # Calculate late days
        late_days = (current_date - due_date).days
        if late_days > 0:
            penalty = late_days * 1  # ₹1 per day
            penalties.append({
                "rental_id": rented["rental_id"],
                "book_title": rented["title"],
                "penalty": penalty,
                "due_date": rented["due_date"]
            })

    conn.close()

    return jsonify({"penalties": penalties})

@app.route("/books/available", methods=["GET"])
def get_available_books():
    conn = get_db_connection()
    books = conn.execute('SELECT * FROM books WHERE available > 0').fetchall()
    conn.close()
    if books:
        return jsonify([dict(book) for book in books])
    else:
        return jsonify({"message": "No available books"}), 404

@app.route("/books/mybooks", methods=["GET"])
def get_my_books():
    student_id = request.args.get("student_id")  # Get student_id from query params

    if not student_id:
        return jsonify({"error": "Student ID is required"}), 400

    conn = get_db_connection()
    # Retrieve the books rented by the student
    rentals = conn.execute('''
        SELECT b.book_id, b.title, b.author, r.rent_date, r.due_date
        FROM rentals r
        JOIN books b ON r.book_id = b.book_id
        WHERE r.user_id = ? AND r.returned = 0
    ''', (student_id,)).fetchall()
    
    conn.close()
    
    if rentals:
        return jsonify([dict(rental) for rental in rentals])
    else:
        return jsonify({"message": "No rented books found"}), 404


# Add or update a book
@app.route("/add_book", methods=["POST"])
def add_book():
    data = request.json
    conn = get_db_connection()
    cur = conn.cursor()
    print("Received data:", data)

    # Ensure count is valid
    new_count = int(data.get("count", 1))

    # Check if book exists by title and author
    cur.execute(
        'SELECT * FROM books WHERE title = ? AND author = ?',
        (data.get("title"), data.get("author"))
    )
    book = cur.fetchone()

    if book:
        # Update count and ensure available is true
        cur.execute(
            'UPDATE books SET count = count + ?, available = 1 WHERE book_id = ?',
            (new_count, book["book_id"])
        )
        conn.commit()
        conn.close()
        return jsonify({"message": "Book count updated!", "book_id": book["book_id"]})
    else:
        # Insert new book with default available = 1
        cur.execute(
            'INSERT INTO books (title, author, count) VALUES (?, ?, ?)',
            (data.get("title"), data.get("author"), new_count)
        )
        conn.commit()
        book_id = cur.lastrowid
        conn.close()
        return jsonify({"message": "Book added successfully!", "book_id": book_id})

@app.route("/update_book", methods=["PUT"])
def update_book():
    book_id = request.args.get("book_id")
    title = request.args.get("title")
    author = request.args.get("author")

    conn = get_db_connection()
    cur = conn.cursor()

    if book_id:
        cur.execute("SELECT * FROM books WHERE book_id = ?", (book_id,))
    elif title and author:
        cur.execute("SELECT * FROM books WHERE title = ? AND author = ?", (title, author))
    else:
        conn.close()
        return jsonify({"error": "Provide either book_id or both title and author"}), 400

    book = cur.fetchone()
    if not book:
        conn.close()
        return jsonify({"error": "Book not found"}), 404

    updated_title = request.json.get("title", book["title"])
    updated_author = request.json.get("author", book["author"])
    updated_count = int(request.json.get("count", book["count"]))

    # 🛑 Check if user is trying to reduce count to 0 while the book is not available
    if updated_count == 0 and book["available"] == 0:
        conn.close()
        return jsonify({
            "error": "Cannot reduce count to 0 while book is currently rented or unavailable."
        }), 400

    updated_available = 1 if updated_count > 0 else 0

    cur.execute(
        '''UPDATE books SET title = ?, author = ?, count = ?, available = ? WHERE book_id = ?''',
        (
            updated_title,
            updated_author,
            updated_count,
            updated_available,
            book["book_id"]
        )
    )

    conn.commit()
    conn.close()
    return jsonify({"message": "Book updated successfully!", "book_id": book["book_id"]})


# Get all books
@app.route("/books", methods=["GET"])
def get_books():
    conn = get_db_connection()
    books = conn.execute('SELECT * FROM books').fetchall()
    conn.close()
    return jsonify([dict(book) for book in books])

# Add these endpoints to your Flask app

@app.route("/remove_book_by_id/<int:book_id>", methods=["DELETE"])
def remove_book_by_id(book_id):
    conn = get_db_connection()
    cur = conn.cursor()
    
    # First get the book details to return in response
    cur.execute('SELECT * FROM books WHERE book_id = ?', (book_id,))
    book = cur.fetchone()
    
    if not book:
        conn.close()
        return jsonify({"error": "Book not found"}), 404
    
    # Delete the book
    cur.execute('DELETE FROM books WHERE book_id = ?', (book_id,))
    conn.commit()
    conn.close()
    
    return jsonify(dict(book))

@app.route("/remove_book_by_name/<string:title>", methods=["DELETE"])
def remove_book_by_name(title):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('SELECT * FROM books WHERE title = ?', (title,))
    book = cur.fetchone()
    
    if not book:
        conn.close()
        return jsonify({"error": "Book not found"}), 404
    
    # Delete the book
    cur.execute('DELETE FROM books WHERE title = ?', (title,))
    conn.commit()
    conn.close()
    
    return jsonify(dict(book))

# Start the Flask server
if __name__ == "__main__":
    app.run(debug=True, port=8000) 