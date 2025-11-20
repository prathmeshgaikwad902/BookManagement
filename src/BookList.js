import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function BookList() {
    const [books, setBooks] = useState([]);

    // Fetch books from backend
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/books");
                setBooks(res.data);
            } catch (err) {
                console.error("Failed to fetch books", err);
            }
        };

        fetchBooks();
    }, []);

    // Fixed image URL
    const defaultImage = "https://plus.unsplash.com/premium_photo-1677187301535-b46cec7b2cc8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fGJvb2slMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D";

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Book List</h2>
                <Link to="/books/new" className="btn btn-primary">Add New Book</Link>
            </div>

            <div className="row">
                {books.map(book => (
                    <div key={book.id} className="col-md-4 mb-4">
                        <div className="card h-100">
                            <img
                                src={defaultImage}
                                className="card-img-top"
                                alt="Book Cover"
                                style={{ height: '200px', objectFit: 'cover' }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{book.title}</h5>
                                <p className="card-text">Author: {book.author}</p>
                                <Link to={`/books/${book.id}`} className="btn btn-sm btn-outline-primary">View Details</Link>
                            </div>
                        </div>
                    </div>
                ))}

                {books.length === 0 && (
                    <div className="col-12">
                        <p>No books available.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default BookList;
