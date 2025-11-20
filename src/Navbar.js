import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav style={styles.nav}>
            <h2 style={styles.logo}>BookManagement</h2>
            <ul style={styles.navList}>
                <li><Link to="/" style={styles.link}>Home</Link></li>
                <li><Link to="/register" style={styles.link}>Register</Link></li>
            </ul>
        </nav>
    );
}

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 20px',
        backgroundColor: '#333',
        color: '#fff'
    },
    logo: {
        margin: 0
    },
    navList: {
        listStyle: 'none',
        display: 'flex',
        gap: '15px',
        margin: 0,
        padding: 0
    },
    link: {
        color: '#fff',
        textDecoration: 'none'
    }
};

export default Navbar;
