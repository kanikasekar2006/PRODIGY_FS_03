import React, { useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaTrash, FaCheckCircle } from 'react-icons/fa';

const Cart = () => {
    const { cart, removeFromCart, cartTotal, clearCart } = useCart();
    const [customer, setCustomer] = useState({ name: '', email: '', address: '' });
    const [orderSuccess, setOrderSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const orderData = {
            items: cart.map(item => ({ product: item._id, quantity: item.quantity })),
            totalAmount: cartTotal,
            customer
        };

        try {
            await axios.post('http://localhost:5000/api/orders', orderData);
            setOrderSuccess(true);
            clearCart();
        } catch (err) {
            console.error(err);
            alert('Failed to place order');
        }
    };

    if (orderSuccess) {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
                    <FaCheckCircle size={64} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
                    <h2 style={{ marginBottom: '1rem' }}>Order Placed Successfully!</h2>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                        Thank you for your purchase. We will process it shortly.
                    </p>
                    <Link to="/" className="btn btn-primary">Continue Shopping</Link>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <h2>Your cart is empty</h2>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 className="section-title">Shopping Cart</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="card">
                    {cart.map(item => (
                        <div key={item._id} style={{
                            display: 'flex',
                            gap: '1rem',
                            paddingBottom: '1rem',
                            marginBottom: '1rem',
                            borderBottom: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                            <div style={{ flex: 1 }}>
                                <h3>{item.name}</h3>
                                <p style={{ color: 'var(--color-text-muted)' }}>${item.price} x {item.quantity}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>${item.price * item.quantity}</p>
                                <button onClick={() => removeFromCart(item._id)} style={{ color: 'var(--color-accent)', background: 'none' }}>
                                    <FaTrash />
                                </button>
                            </div>
                        </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
                        <span>Total:</span>
                        <span>${cartTotal}</span>
                    </div>
                </div>

                <div className="card" style={{ height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Checkout Details</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Full Name"
                            required
                            value={customer.name}
                            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--color-bg)', border: '1px solid #334155', color: 'white' }}
                        />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            value={customer.email}
                            onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--color-bg)', border: '1px solid #334155', color: 'white' }}
                        />
                        <textarea
                            placeholder="Shipping Address"
                            required
                            value={customer.address}
                            onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                            style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--color-bg)', border: '1px solid #334155', color: 'white', minHeight: '100px' }}
                        />
                        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                            Place Order (${cartTotal})
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Cart;
