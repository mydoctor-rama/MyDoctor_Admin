import React, { useEffect, useState } from 'react';
import './OrderHistory.css';
import './mediaQuery.css';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import { ToastContainer } from 'react-toastify';
import uparrow from '../../components/Assets/Images/up-arrow.png';
import Banner1 from '../../components/Assets/Images/Banner5_1.jpeg';
import whatsapp_pnp from '../../components/Assets/Images/whatsapp_pnp.png';
import call from '../../components/Assets/Images/call.png';
import { LiaRupeeSignSolid } from "react-icons/lia";
import { config } from '../../../config.js';
import { Link } from 'react-router-dom';
import { FaAngleRight } from 'react-icons/fa6';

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

    // Status mapping
    const statusNames = {
        placed: 'Placed',
        processing: 'Processing',
        delivered: 'Delivered',
        cancelled: 'Cancelled', // Add more statuses as needed
    };

    // Function to determine the progress percentage based on order status
    const getProgressPercentage = (status) => {
        switch (status) {
            case 'placed':
                return 33; // 1/3
            case 'processing':
                return 66; // 2/3
            case 'delivered':
                return 100; // Completed
            default:
                return 0; // Unknown status
        }
    };

    return (
        <>
            <MobileHeader title={"My Orders"} />
            <ToastContainer />
            <div className='order-con'>
                <div className="order-cards-container">
                    {loading ? (
                        <div className="spinnerCon">
                            <div className="spinner"></div>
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
                                                <p className='store-details'>Store: Store  {/* Store name, whatsapp, call */}
                                                    <img className='contact-options-icon' src={whatsapp_pnp} alt="what-app" />
                                                    <img className='contact-options-icon' src={call} alt="call" />
                                                </p>
                                                <p>Shop: {order.user.user_name}</p>
                                                <p>Date: {new Date(order.created_at).toLocaleDateString()}</p>
                                                <p>Order Status: <b>{statusNames[order.status] || "Unknown Status"}</b></p>
                                            </div>
                                        </div>


                                        <div className="order-summary">
                                            <p>Subtotal: <span><LiaRupeeSignSolid/>{order.product.selling_price}</span></p>
                                            <p>Qty: <span>{order.qty}</span></p>
                                            <p>Discount: <span><LiaRupeeSignSolid/>{order.product.discount}</span></p>
                                            <p>Delivery: <span><LiaRupeeSignSolid />0</span></p>
                                            <p>GST Title: <span><LiaRupeeSignSolid />00</span></p>
                                            <p>Other Taxes: <span><LiaRupeeSignSolid />00</span></p>
                                            <p className="total">Total:
                                                <span><LiaRupeeSignSolid/>{(order.product.selling_price * order.qty - order.product.discount).toFixed(2)}</span>
                                            </p>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="progress-container">
                                            <div
                                                className="progress-bar"
                                                style={{ width: `${getProgressPercentage(order.status)}%` }}
                                            />
                                        </div>

                                        <div className="view-products-link">
                                            <Link to={`/product/service/${order.product.store_id}`} className='view-link'>View more products of this store <FaAngleRight /></Link>
                                        </div>

                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Add some styles for the spinner and progress bar */}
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
                .progress-container {
                    background-color: #eee;
                    border-radius: 5px;
                    height: 10px;
                    margin-top: 10px;
                    overflow: hidden;
                }
                .progress-bar {
                    background-color: #4caf50; /* Green color for progress */
                    height: 100%;
                    transition: width 0.4s ease; /* Smooth transition */
                }
            `}</style>

        </>
    );
}

export default OrderHistory;