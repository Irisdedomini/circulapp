// src/pages/Dashboard.jsx
import React from 'react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';

const sampleProducts = [
    { id: 1, name: 'Cartón', type: 'Reciclable', quantity: 10, image: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Botella PET', type: 'Reciclable', quantity: 5, image: 'https://via.placeholder.com/150' },
];

export default function Dashboard() {
    return (
        <Layout>
            <h1>Bienvenido a Circulapp</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {sampleProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </Layout>
    );
}
