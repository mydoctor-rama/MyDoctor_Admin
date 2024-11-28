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
    const [loading, setLoading] = useState(true);

    const toggleCard = (orderId) => {
        setExpandedOrderId(prevId => (prevId === orderId ? null : orderId));
    };

    const user_id = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).uid : '';

    const fetchUserOrders = async (user_id) => {
        setLoading(true);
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
                // Automatically expand the first order if available
                if (result.data.length > 0) {
                    setExpandedOrderId(result.data[0].uid); // Expand the first order
                }
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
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
        cancelled: 'Cancelled',
    };

    // Function to determine the progress percentage based on order status
    const getProgressPercentage = (status) => {
        switch (status) {
            case 'placed':
                return 33;
            case 'processing':
                return 66;
            case 'delivered':
                return 100;
            default:
                return 0;
        }
    };

    // Handle phone and WhatsApp actions
    const handlePhone = (store) => {
        const phoneNumbers = store?.details?.filter(detail => detail.type === 'phone').map(detail => detail.value);
        window.open(`tel:${phoneNumbers[0] ? phoneNumbers[0] : ''}`);
    };

    const handleWhatsapp = (store) => {
        const whatsappNumbers = store?.details?.filter(detail => detail.type === 'whatsapp').map(detail => detail.value);
        window.open(`https://wa.me/${whatsappNumbers[0] ? whatsappNumbers[0] : ''}`, '_blank');
    };

    const calculateTotalAmount = (orderData) => {
        // Convert all values to integers or default to 0 if not provided
        const basePrice = (parseInt(orderData.product.price) || 0) * (parseInt(orderData.qty) || 1);
        const discountAmount = ((parseInt(orderData.product.discount) || 0) / 100) * basePrice;
        const gst = parseInt(orderData.product.gst) || 0;
        const deliveryCharge = parseInt(orderData.store.delivery_charge) || 0;
        const gstCharge = orderData.store.gst_charge 
            ? basePrice * (parseInt(orderData.store.gst_charge) / 100) 
            : 0;
    
        // Perform the total calculation
        const total = basePrice - discountAmount + gst + deliveryCharge + gstCharge;
    
        // Return the calculated total or 0 if it's invalid
        return isNaN(total) ? 0 : total;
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
                                            <img src={uparrow} alt="arrow" style={{ transform: expandedOrderId === order.uid ? 'rotate(0deg)' : 'rotate(360deg)' }} />
                                        </div>
                                        <div className="order-id">
                                            <span>{order.product?.name || "Unknown Product"}</span>
                                            <span className='view'> View</span>
                                        </div>
                                    </div>
                                    {expandedOrderId === order.uid && (
                                        <div className="order-summary-collapsed">
                                            <img src={Banner1} alt="Product_Image" />
                                            <span className="product-name">{order.product?.name || "Product Name"}</span>
                                        </div>
                                    )}
                                </div>
                                {expandedOrderId === order.uid && (
                                    <div className="order-content">
                                        <div className="order-details">
                                            <img src={Banner1} alt="Product_Image" />
                                            <div className="product-info">
                                                <p>Order Id : <b>#{order.uid}</b></p>
                                                <p>Product: <b>{order.product?.name || "Unknown Product"}</b></p>
                                                <p>Store: <b>{order.store?.name || "Unknown Store"}</b></p>
                                                <p>Shop: <b>{order.user?.user_name || "Unknown User"}</b></p>
                                                <p>Date: <b>{new Date(order.created_at).toLocaleDateString()}</b></p>
                                                <p>Order Status: <b>{statusNames[order.status] || "Unknown Status"}</b></p>
                                                <p className='store-details'>
                                                    <img onClick={() => handleWhatsapp(order.store)} className='contact-options-icon' src={whatsapp_pnp} alt="whatsapp" />
                                                    <img onClick={() => handlePhone(order.store)} className='contact-options-icon' src={call} alt="call" />
                                                </p>
                                            </div>
                                        </div>
                                        <div className="order-summary">
                                            {/* New list */}
                                            <p>{order.product.name}: 
                                                <span><LiaRupeeSignSolid />{order.product.price}</span></p>
                                            <p> Qty: 
                                                <span>{order.qty}</span></p>
                                            <p> Discount: 
                                                <span>{order.product.discount}%</span></p> {/* Display percentage */}
                                            {/* Display other taxes */}
                                            <p> + Other Taxes: 
                                                <span><LiaRupeeSignSolid />{order.product.gst}</span></p>
                                            <p> + {order.store.delivery_title}: 
                                                <span><LiaRupeeSignSolid />{order.store.delivery_charge}</span></p>
                                            { 
                                                order.store.gst_charge ? 
                                                    (<p> + {order.store.gst_title}: 
                                                        <span><LiaRupeeSignSolid />({order.store.gst_charge}%)</span></p>) 
                                                    : '' 
                                            }
                                            {/* Display Total Amount Payable */}
                                            <p className="total"> Total Amount : 
                                                <span><LiaRupeeSignSolid />{calculateTotalAmount(order).toFixed(2)}</span></p>
                                        </div>
                                        {/* Progress Bar */}
                                        <div className="progress-container">
                                            <div className="progress-bar" style={{ width: `${getProgressPercentage(order.status)}%` }} />
                                        </div>
                                        {/* Link to view more products */}
                                        <div className="view-products-link">
                                            <Link to={`/product/service/${order.product?.store_id}`} className='view-link'>View more products of this store 
                                                <FaAngleRight /></Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Spinner CSS */}
            <style jsx>{`
                .spinnerCon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 100px;
                }
                .spinner {
                    border: 8px solid #f3f3f3;
                    border-top: 8px solid #ee2e31;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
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
                    background-color: #4caf50;
                    height: 100%;
                    transition: width 0.4s ease;
                }
            `}</style>
        </>
    );
};

export default OrderHistory;