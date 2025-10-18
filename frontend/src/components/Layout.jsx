// src/components/Layout.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function Layout({ children }) {
    return (
        <div>
            <nav style={{ background: '#4CAF50', padding: '10px', color: 'white' }}>
                <Link to="/dashboard" style={{ margin: '10px', color: 'white', textDecoration: 'none' }}>Inicio</Link>
                <Link to="/publish" style={{ margin: '10px', color: 'white', textDecoration: 'none' }}>Publicar</Link>
                <Link to="/search" style={{ margin: '10px', color: 'white', textDecoration: 'none' }}>Buscar</Link>
            </nav>
            <main style={{ padding: '20px' }}>
                {children}
            </main>
            <footer style={{ textAlign: 'center', padding: '10px', background: '#f1f1f1' }}>
                Circulapp © 2025
            </footer>
        </div>
    );
}
