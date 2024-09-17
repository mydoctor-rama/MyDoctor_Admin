import React, { useState } from 'react';
import "./OrderPlace.css";
import uparrow from '../../components/Assets/Images/up-arrow.png';
import Banner1 from '../../components/Assets/Images/Banner5_1.jpeg';



function OrderPlace() {
    const [isExpanded, setIsExpanded] = useState(false);
    
    const toggleCard = () => {
        setIsExpanded(prevState => !prevState);
    };


    return (
        <>
            <div className="order-cards-container">
                <div className={`order-card ${isExpanded ? 'expanded' : 'collapsed'}`}>
                    <div className="order-header" onClick={toggleCard}>
                        <div className="order-header-top-sec">
                            <div className="order-id">
                                <span>ORDER ID #2132141414</span>
                            </div>

                            <div className="arrow">
                                <img src={uparrow} alt="arrow" />
                            </div>
                        </div>
                        <div className="order-summary-collapsed">
                            <img src={Banner1} alt="Product Image" />
                            <span className="product-name">Product Name</span>
                        </div>
                    </div>
                    <div className="order-content">
                        <div className="order-details">
                            <img src={Banner1} alt="Product Image" />
                            <div className="product-info">
                                <h3>Product Name</h3>
                                <p>Shop Name</p>
                                <p>Date: 2023-10-01</p>
                                <p>Payment Status: </p>
                            </div>
                        </div>
                        <div className="order-summary">
                            <p>Subtotal <span>&#8377;379.98</span></p>
                            <p>Discount <span>&#8377;-5.30</span></p>
                            <p>Delivery <span>&#8377;10.00</span></p>
                            <p className="total">Total <span>&#8377;384.68</span></p>
                        </div>
                        <button onclick="window.location.href='Order_tracking.html'" className="track-order-btn mx-auto">Order Place</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default OrderPlace