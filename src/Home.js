import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
    const backgroundStyle = {
        backgroundImage: 'url("https://images.unsplash.com/photo-1512820790803-83ca734da794")', // You can change this
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
    };

    const overlayStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: '40px',
    borderRadius: '10px',
    textAlign: 'center',
    maxWidth: '700px',
    fontFamily: '"Merriweather", serif',
    color: 'white'
};

const headingStyle = {
    fontFamily: '"Poppins", sans-serif',
    fontWeight: '600',
    fontSize: '3rem'
};

const paragraphStyle = {
    fontFamily: '"Merriweather", serif',
    fontWeight: '300',
    fontSize: '1.25rem'
};


    return (
        <div style={backgroundStyle}>
            <div style={overlayStyle}>
                <h1 className="display-4">Welcome to the Book Management System</h1>
                <p className="lead">This is the Home page. Use the navigation above to get started.</p>
            </div>
        </div>
    );
}

export default Home;
