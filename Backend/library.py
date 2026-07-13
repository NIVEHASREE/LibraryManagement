'''from datetime import datetime, timedelta

# In-memory storage
users = []
authors = []
books = []
rentals = []

# Add a new user
def add_user(name, contact, wallet):
    user_id = len(users) + 1
    users.append({"user_id": user_id, "name": name, "contact": contact, "wallet": wallet})
    print(f"User added successfully! ID: {user_id}, Name: {name}, Wallet: {wallet} Rs")

# Add money to wallet
def add_money(user_id, amount):
    user = next((u for u in users if u["user_id"] == user_id), None)
    if user:
        user["wallet"] += amount
        print(f"Added {amount} Rs to wallet. New balance: {user['wallet']} Rs")
    else:
        print("User not found.")

# Add a new author
def add_author(name, nationality):
    author_id = len(authors) + 1
    authors.append({"author_id": author_id, "name": name, "nationality": nationality})
    print(f"Author added successfully! ID: {author_id}, Name: {name}")

# Add a new book
def add_book(title, author_id):
    book_id = len(books) + 1
    books.append({"book_id": book_id, "title": title, "author_id": author_id, "available": True})
    print(f"Book added successfully! ID: {book_id}, Title: {title}")

# Rent a book
def rent_book(user_id, book_id):
    user = next((u for u in users if u["user_id"] == user_id), None)
    book = next((b for b in books if b["book_id"] == book_id and b["available"]), None)
    if book and user:
        rent_date = datetime.now().strftime("%Y-%m-%d")
        due_date = (datetime.now() + timedelta(days=14)).strftime("%Y-%m-%d")
        rental_id = len(rentals) + 1
        rentals.append({"rental_id": rental_id, "user_id": user_id, "book_id": book_id, "rent_date": rent_date, "due_date": due_date, "returned": False})
        book["available"] = False
        print(f"Book rented successfully! Rental ID: {rental_id}, Due Date: {due_date}")
    else:
        print("Book is not available or user not found.")

# Return a book and charge fees
def return_book(rental_id):
    rental = next((r for r in rentals if r["rental_id"] == rental_id and not r["returned"]), None)
    if rental:
        return_date = datetime.now()
        due_date = datetime.strptime(rental["due_date"], "%Y-%m-%d")
        days_late = max((return_date - due_date).days, 0)
        user = next(u for u in users if u["user_id"] == rental["user_id"])
        fee = 14 + (days_late * (3 if days_late > 0 else 1))
        if user["wallet"] >= fee:
            user["wallet"] -= fee
            rental["returned"] = True
            book = next(b for b in books if b["book_id"] == rental["book_id"])
            book["available"] = True
            print(f"Book returned successfully! Charged: {fee} Rs, Remaining Wallet: {user['wallet']} Rs")
        else:
            print("Insufficient balance in wallet.")
    else:
        print("Invalid Rental ID or Book already returned.")

# View users
def view_users():
    print("\nUsers:")
    for user in users:
        print(f"ID: {user['user_id']}, Name: {user['name']}, Wallet: {user['wallet']} Rs")

# View authors
def view_authors():
    print("\nAuthors:")
    for author in authors:
        print(f"ID: {author['author_id']}, Name: {author['name']}")

# View books
def view_books():
    print("\nBooks:")
    for book in books:
        status = "Available" if book["available"] else "Rented"
        print(f"ID: {book['book_id']}, Title: {book['title']}, Status: {status}")

# View rented books
def view_rented_books():
    print("\nRented Books:")
    for rental in rentals:
        if not rental["returned"]:
            print(f"Rental ID: {rental['rental_id']}, User ID: {rental['user_id']}, Book ID: {rental['book_id']}, Due Date: {rental['due_date']}")

# Main Menu
def main():
    while True:
        print("\nLibrary Management System")
        print("1. Add User")
        print("2. Add Author")
        print("3. Add Book")
        print("4. Rent Book")
        print("5. Return Book")
        print("6. View Users")
        print("7. View Authors")
        print("8. View Books")
        print("9. View Rented Books")
        print("10. Add Money to Wallet")
        print("11. Exit")
        
        choice = input("Enter your choice: ")
        
        if choice == '1':
            name = input("Enter user name: ")
            contact = input("Enter contact details: ")
            wallet = float(input("Enter initial wallet amount: "))
            add_user(name, contact, wallet)
        elif choice == '2':
            name = input("Enter author name: ")
            nationality = input("Enter nationality: ")
            add_author(name, nationality)
        elif choice == '3':
            title = input("Enter book title: ")
            author_id = int(input("Enter author ID: "))
            add_book(title, author_id)
        elif choice == '4':
            user_id = int(input("Enter user ID: "))
            book_id = int(input("Enter book ID: "))
            rent_book(user_id, book_id)
        elif choice == '5':
            rental_id = int(input("Enter rental ID: "))
            return_book(rental_id)
        elif choice == '6':
            view_users()
        elif choice == '7':
            view_authors()
        elif choice == '8':
            view_books()
        elif choice == '9':
            view_rented_books()
        elif choice == '10':
            user_id = int(input("Enter user ID: "))
            amount = float(input("Enter amount to add: "))
            add_money(user_id, amount)
        elif choice == '11':
            print("Exiting system...")
            break
        else:
            print("Invalid choice, try again.")

if __name__ == "__main__":
    main()
'''

from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

users = []
authors = []
books = []
rentals = []

@app.route("/add_user", methods=["POST"])
def add_user():
    data = request.json
    user_id = len(users) + 1
    users.append({"user_id": user_id, "name": data["name"], "contact": data["contact"], "wallet": data["wallet"]})
    return jsonify({"message": "User added successfully!", "user_id": user_id})

@app.route("/add_book", methods=["POST"])
def add_book():
    data = request.json
    book_id = len(books) + 1
    for book in books:
        if book["title"] == data["title"] and book["author_id"] == data["author_id"]:
            book["count"] += 1
            return jsonify({"message": "Book count updated!", "book_id": book["book_id"]})
    books.append({"book_id": book_id, "title": data["title"], "author_id": data["author_id"], "available": True,"count":1})
    return jsonify({"message": "Book added successfully!", "book_id": book_id})

@app.route("/rent_book", methods=["POST"])
def rent_book():
    data = request.json
    user = next((u for u in users if u["user_id"] == data["user_id"]), None)
    book = next((b for b in books if b["book_id"] == data["book_id"] and b["available"]), None)
    if book and user:
        data["count"]-=1
        rental_id = len(rentals) + 1
        rent_date = datetime.now().strftime("%Y-%m-%d")
        due_date = (datetime.now() + timedelta(days=14)).strftime("%Y-%m-%d")
        rentals.append({"rental_id": rental_id, "user_id": data["user_id"], "book_id": data["book_id"], "rent_date":rent_date,"due_date": due_date, "returned": False})
        if book["count"]==0:
            book["available"] = False
        return jsonify({"message": "Book rented successfully!", "rental_id": rental_id, "due_date": due_date})
    return jsonify({"error": "Book not available or user not found"}), 400

@app.route("/return_book", methods=["POST"])
def return_book():
    data = request.json
    rental = next((r for r in rentals if r["rental_id"] == data["rental_id"] and not r["returned"]), None)
    if rental:
        rental["returned"] = True
        book = next(b for b in books if b["book_id"] == rental["book_id"])
        book["available"] = True
        return jsonify({"message": "Book returned successfully!"})
    return jsonify({"error": "Invalid Rental ID or Book already returned"}), 400

# Get all books
@app.route("/books", methods=["GET"])
def get_books():
    return jsonify(books)

# Start the Flask server
if __name__ == "__main__":
    app.run(debug=True, port=8000)
