import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function BookDetails() {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookDetails = async () => {
            try {
                const res = await axios.get(`http://localhost:8080/api/books/${id}`);
                setBook(res.data);
            } catch (err) {
                setError('Failed to load book details.');
                console.error(err);
            }
        };

        fetchBookDetails();
    }, [id]);

    const handleBuyNow = () => {
        // Replace this with your actual buy functionality (e.g. redirect, order API, etc.)
        alert(`Proceeding to buy: ${book?.title}`);
    };

    if (error) {
        return <div className="container mt-4"><p className="text-danger">{error}</p></div>;
    }

    if (!book) {
        return <div className="container mt-4"><p>Loading book details...</p></div>;
    }

    const defaultImage = "https://plus.unsplash.com/premium_photo-1677187301535-b46cec7b2cc8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fGJvb2slMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D";

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Book Details</h2>
            <div className="card mb-3">
                <div className="row g-0">
                    <div className="col-md-4">
                        <img src={defaultImage} className="img-fluid rounded-start" alt="Book Cover" />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h5 className="card-title">{book.title}</h5>
                            <p className="card-text"><strong>Author:</strong> {book.author}</p>
                            <p className="card-text"><strong>Description:</strong> {book.description || 'No description available.'}</p>
                            <p className="card-text"><small className="text-muted">Book ID: {book.id}</small></p>
                            <button className="btn btn-success mt-3" onClick={handleBuyNow}>
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BookDetails;
