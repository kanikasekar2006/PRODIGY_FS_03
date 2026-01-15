import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaFilter } from 'react-icons/fa';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState('');
    const [sort, setSort] = useState('');
    const { addToCart } = useCart();

    useEffect(() => {
        fetchProducts();
    }, [sort, filter]);

    const fetchProducts = async () => {
        let url = 'http://localhost:5000/api/products';
        const params = [];
        if (filter) params.push(`category=${filter}`);
        if (sort) params.push(`sort=${sort}`);
        if (params.length) url += `?${params.join('&')}`;

        try {
            const res = await axios.get(url);
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{
                marginBottom: '2rem',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                alignItems: 'center',
                background: 'var(--color-surface)',
                padding: '1rem',
                borderRadius: 'var(--radius-lg)'
            }}>
                <h1 className="section-title" style={{ margin: 0, fontSize: '1.5rem' }}>Our Collection</h1>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <select
                        onChange={(e) => setFilter(e.target.value)}
                        style={{
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-md)',
                            background: 'var(--color-bg)',
                            color: 'white',
                            border: '1px solid #334155'
                        }}
                    >
                        <option value="">All Categories</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Home">Home</option>
                    </select>

                    <select
                        onChange={(e) => setSort(e.target.value)}
                        style={{
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-md)',
                            background: 'var(--color-bg)',
                            color: 'white',
                            border: '1px solid #334155'
                        }}
                    >
                        <option value="">Sort By</option>
                        <option value="price">Price: Low to High</option>
                        <option value="-price">Price: High to Low</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-3">
                {products.map(product => (
                    <div key={product._id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{
                            height: '200px',
                            marginBottom: '1rem',
                            borderRadius: 'var(--radius-md)',
                            overflow: 'hidden',
                            position: 'relative'
                        }}>
                            <img
                                src={product.image}
                                alt={product.name}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    transition: 'transform 0.3s'
                                }}
                                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                            />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem', flex: 1 }}>
                            {product.description.substring(0, 50)}...
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                            <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>${product.price}</span>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <Link to={`/product/${product._id}`} className="btn" style={{ background: 'var(--color-bg)', color: 'white' }}>
                                    View
                                </Link>
                                <button
                                    onClick={() => addToCart(product)}
                                    className="btn btn-primary"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
