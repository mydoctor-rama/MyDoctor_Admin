import React, { useEffect, useState } from 'react';
import './OrderHistory.css';
import './mediaQuery.css';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import { ToastContainer } from 'react-toastify';
import uparrow from '../../components/Assets/Images/up-arrow.png';
import Banner1 from '../../components/Assets/Images/Banner5_1.jpeg';
import { config } from '../../../config.js';

const OrderHistory = () => {
    const [expandedOrderId, setExpandedOrderId] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true); // Loading state

    const toggleCard = (orderId) => {
        setExpandedOrderId(prevId => (prevId === orderId ? null : orderId));
    };

    const user_id = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).uid : '';

    const fetchUserOrders = async (user_id) => {
        setLoading(true); // Set loading to true before fetching
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/orders/${user_id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const result = await response.json();
            if (result.status) {
                setOrders(result.data);
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false); // Set loading to false after fetching
        }
    };

    useEffect(() => {
        if (user_id) {
            fetchUserOrders(user_id);
        }
    }, [user_id]);

    return (
        <>
            <MobileHeader title={"My Orders"} />
            <ToastContainer />
            <div className='order-con'>
                <div className="order-cards-container">
                    {loading ? (
                        <div className="spinnerCon">
                            <div className="spinner"></div> {/* Spinner element */}
                        </div>
                    ) : (
                        orders.map(order => (
                            <div key={order.uid} className={`order-card ${expandedOrderId === order.uid ? 'expanded' : 'collapsed'}`}>
                                <div className="order-header" onClick={() => toggleCard(order.uid)}>
                                    <div className="order-header-top-sec">
                                        <div className="arrow">
                                            <img src={uparrow} alt="arrow" style={{ transform: expandedOrderId === order.uid ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                                        </div>
                                        <div className="order-id">
                                            <span>ORDER ID &nbsp; #{order.uid}</span>
                                        </div>
                                    </div>
                                    {expandedOrderId === order.uid && (
                                        <div className="order-summary-collapsed">
                                            <img src={Banner1} alt="Product_Image" />
                                            <span className="product-name">{order.product.name}</span>
                                        </div>
                                    )}
                                </div>
                                {expandedOrderId === order.uid && (
                                    <div className="order-content">
                                        <div className="order-details">
                                            <img src={Banner1} alt="Product_Image" />
                                            <div className="product-info">
                                                <h3>Product: {order.product.name}</h3>
                                                <p>Shop: {order.user.user_name}</p>
                                                <p>Date: {new Date(order.created_at).toLocaleDateString()}</p>
                                                <p>Order Status: {order.status}</p>
                                            </div>
                                        </div>
                                        <div className="order-summary">
                                            <p>Subtotal: <span>&#8377;{order.product.selling_price}</span></p>
                                            <p>Qty: <span>{order.qty}</span></p>
                                            <p>Discount: <span>&#8377;{order.product.discount}</span></p>
                                            <p>Delivery: <span>&#8377;0</span></p> {/* Assuming delivery is free */}
                                            <p className="total">Total: <span>&#8377;{(order.product.selling_price * order.qty - order.product.discount).toFixed(2)}</span></p>
                                        </div>
                                        {/* Update button to use React's event handling */}
                                        {/* Replace with your actual tracking page URL */}
                                        <button className="track-order-btn mx-auto">Track Order</button>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Add some styles for the spinner */}
            <style jsx>{`
                .spinnerCon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 100px; /* Adjust height as needed */
                }
                .spinner {
                    border: 8px solid #f3f3f3; /* Light grey */
                    border-top: 8px solid #ee2e31; /* Blue */
                    border-radius: 50%;
                    width: 40px; /* Size of the spinner */
                    height: 40px; /* Size of the spinner */
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>

        </>
    );
}

export default OrderHistory;