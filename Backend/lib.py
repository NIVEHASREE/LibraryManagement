from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

users = []
authors = []
books = []
rentals = []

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

@app.route("/books", methods=["GET"])
def get_books():
    return jsonify(books)

if __name__ == "__main__":
    app.run(debug=True, port=8000)
