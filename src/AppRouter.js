import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './Navbar';
import Home from './Home';
import Login from './Login';
import Register from './Register';
import BookList from './BookList';
import BookDetails from './BookDetails';
import AddEditBook from './AddEditBook';

function AppRouter() {
    return (
        <>
            <Navbar />
            <Routes>
                {/* First page shown */}
                <Route path="/" element={<Home />} />

                {/* Auth routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Book routes */}
                <Route path="/books" element={<BookList />} />
                <Route path="/books/:id" element={<BookDetails />} />
                <Route path="/books/new" element={<AddEditBook />} />
                <Route path="/books/edit/:id" element={<AddEditBook />} />

                {/* Catch-all route */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </>
    );
}

export default AppRouter;
