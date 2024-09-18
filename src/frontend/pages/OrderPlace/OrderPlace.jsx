import React, { useEffect, useState } from 'react';
import "./OrderPlace.css";
import uparrow from '../../components/Assets/Images/up-arrow.png';
import Banner1 from '../../components/Assets/Images/Banner5_1.jpeg';
import { useParams } from 'react-router-dom';
import { config } from '../../../config.js';
import MobileHeader from '../../components/MobileHeader/MobileHeader.jsx';




function OrderPlace() {
    let { id } = useParams();

    const [isExpanded, setIsExpanded] = useState(false);
    const [productDetails, setProductDetails] = useState('');
    
    const toggleCard = () => {
        setIsExpanded(prevState => !prevState);
    };

    const fetchOrderData = async (orderId) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            })
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            setProductDetails(result);
        } catch (error) {
            console.error('Fetching order failed', error);
        }
    };
    useEffect(() => {
        fetchOrderData(id);
    },[id])

    
    return (
        <>
            <MobileHeader title={'Order Details'}/>
            <div className="order-cards-container">
                <div className={`order-card ${isExpanded ? 'expanded' : 'collapsed'}`}>
                    <div className="order-header" onClick={toggleCard}>
                        <div className="order-header-top-sec">
                            <div className="arrow">
                                <img src={uparrow} alt="arrow" />
                            </div>
                            <div className="order-id">
                                <span>ORDER ID &nbsp; #{id}</span>
                            </div>
                        </div>
                        <div className="order-summary-collapsed">
                            <img src={Banner1} alt="Product_Image" />
                            <span className="product-name">Product Name Product Name</span>
                        </div>
                    </div>
                    <div className="order-content">
                        <div className="order-details">
                            <img src={Banner1} alt="Product_Image" />
                            <div className="product-info">
                                <h3>Product Name Name</h3>
                                <p>Shop Name Name Name Name</p>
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