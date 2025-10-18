// src/components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '10px',
            padding: '15px',
            margin: '10px',
            width: '200px',
            textAlign: 'center',
            boxShadow: '2px 2px 8px rgba(0,0,0,0.1)'
        }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '10px' }} />
            <h3>{product.name}</h3>
            <p>{product.type}</p>
            <p>Cantidad: {product.quantity}</p>
            <Link to={`/items/${product.id}`} style={{ color: 'white', background: '#4CAF50', padding: '5px 10px', borderRadius: '5px', textDecoration: 'none' }}>Ver detalle</Link>
        </div>
    );
}
