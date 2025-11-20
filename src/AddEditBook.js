import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function AddEditBook() {
    const [book, setBook] = useState({
        title: '',
        author: '',
        genre: '',
        publicationDate: '',
        description: '',
    });

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:8080/api/books/${id}`)
                .then(res => setBook(res.data))
                .catch(err => console.error("Failed to fetch book:", err));
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBook(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const apiCall = id
            ? axios.put(`http://localhost:8080/api/books/${id}`, book)
            : axios.post('http://localhost:8080/api/books', book);

        apiCall
            .then(() => navigate('/books'))
            .catch(err => console.error("Failed to submit book:", err));
    };

    return (
        <div className="container mt-4">
            <div className="card shadow p-4">
                <h3 className="mb-4">{id ? 'Edit Book' : 'Add New Book'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            className="form-control"
                            name="title"
                            value={book.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Author</label>
                        <input
                            type="text"
                            className="form-control"
                            name="author"
                            value={book.author}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Genre</label>
                        <input
                            type="text"
                            className="form-control"
                            name="genre"
                            value={book.genre}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Publication Date</label>
                        <input
                            type="date"
                            className="form-control"
                            name="publicationDate"
                            value={book.publicationDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-control"
                            name="description"
                            rows="4"
                            value={book.description}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-success">
                        {id ? 'Update Book' : 'Add Book'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddEditBook;
