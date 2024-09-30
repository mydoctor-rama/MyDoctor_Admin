import React, { useEffect, useState } from 'react';
import "./OrderPlace.css";
// import uparrow from '../../components/Assets/Images/up-arrow.png';
import Banner1 from '../../components/Assets/Images/Banner5_1.jpeg';
// import whatsapp_pnp from '../../components/Assets/Images/whatsapp_pnp.png';
// import call from '../../components/Assets/Images/call.png';
import { Link, useParams } from 'react-router-dom';
import { config } from '../../../config.js';
// import MobileHeader from '../../components/MobileHeader/MobileHeader.jsx';
import Spinner from 'react-bootstrap/Spinner';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import { useNavigate } from 'react-router-dom';
import { LiaRupeeSignSolid } from "react-icons/lia";
import { TiTickOutline } from "react-icons/ti";
import { IoArrowBack } from "react-icons/io5";
// import { Modal, Button } from 'react-bootstrap';




function OrderPlace() {
    let { id } = useParams();

    const [isExpanded, setIsExpanded] = useState(true);
    const [orderData, setOrderData] = useState(null);
    const [error, setError] = useState(null); // State to handle errors


    // const [showModal, setShowModal] = useState(false);

    const navigate = useNavigate();

    // const toggleCard = () => {
    //     setIsExpanded(prevState => !prevState);
    // };

    const fetchOrderData = async (orderId) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/order/${orderId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            if (result.status) {
                setOrderData(result.data);
            } else {
                throw new Error('Failed to fetch order data');
            }
        } catch (error) {
            console.error('Fetching order failed', error);
            setError(error.message); // Set error message
        }
    };

    useEffect(() => {
        fetchOrderData(id);
    }, [id]);

    // if (error) {
    //     return <div className="error-message">Error: {error}</div>; // Display error message
    // }

    if (!orderData) {
        return (
            <div className="spinnerCon">
                <Spinner animation="border" />
            </div> // Show loading state while fetching data
        );
    }

    const placeOrder = async (orderId) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/order/place/${orderId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            if (result.status) {
                toast.success('Order Placed', {
                    position: 'top-center',
                });
                // setShowModal(true);
                setTimeout(() => {
                    window.location.href = '/order/history';
                }, 3000)
            } else {
                throw new Error('Failed to fetch order data');
            }
        } catch (error) {
            console.error('Fetching order failed', error);
            setError(error.message); // Set error message
        }
    }



    // Calculate totals based on order data
    const subtotal = parseFloat(orderData.product.selling_price) * parseInt(orderData.qty);
    const discount = parseFloat(orderData.product.discount);
    const deliveryCharge = 0; // Example fixed delivery charge
    const total = subtotal - discount + deliveryCharge;

    const handleBackClick = () => {
        navigate(-1);
    };


    // const handleClose = () => setShowModal(false);
    

    return (
        <>
            {/* <MobileHeader title={'Order Details'} /> */}
            <div className="order-cards-container">
                <ToastContainer />
                <div className={`order-card ${isExpanded ? 'expanded' : 'collapsed'}`}>
                    <div className="order-header" >
                        <div className="order-header-top-sec">
                            {/* <div className="arrow" onClick={toggleCard}>
                                <img src={uparrow} alt="arrow" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(-180deg)' }} />
                            </div> */}
                            <div className="order-id">
                                <span>ORDER ID &nbsp; #{id}</span>
                            </div>
                        </div>
                        <div className="order-summary-collapsed">
                            <img src={Banner1} alt="Product_Image" />
                            <span className="product-name">{orderData.product.name || ''}</span>
                        </div>
                    </div>
                    <div className="order-content">
                        <div className="order-details">
                            <img src={Banner1} alt="Product_Image" />
                            <div className="product-info">
                                <h3>Product: {orderData.product.name}</h3>
                                {/* Assuming you have a store name in your product data */}
                                <p>Shop: {orderData.store.name}</p>
                                <p>Date: {new Date(orderData.created_at).toLocaleDateString()}</p>
                                <p>Order Status: {orderData.status}</p>
                            </div>
                        </div>
                        <div className="order-summary">
                            {/* <p>Subtotal: <span><LiaRupeeSignSolid />{subtotal.toFixed(2)}</span></p>
                            <p>Qty: <span>{orderData.qty}</span></p>
                            <p>Discount: <span><LiaRupeeSignSolid />-{discount.toFixed(2)}</span></p>
                            <p>Delivery: <span><LiaRupeeSignSolid />{deliveryCharge.toFixed(2)}</span></p>
                            <p className="total">Total: <span><LiaRupeeSignSolid />{total.toFixed(2)}</span></p> */}

                            {/* New list */}
                            <p>{orderData.product.name}: <span><LiaRupeeSignSolid />{subtotal.toFixed(2)}</span></p>
                            <p>Qty: <span>{orderData.qty}</span></p>
                            <p> Discount: <span><LiaRupeeSignSolid />-{discount.toFixed(2)}</span></p>
                            <p>+ Other Taxes: <span><LiaRupeeSignSolid />00</span></p>
                            <p>+ Delivery Title: <span><LiaRupeeSignSolid />{deliveryCharge.toFixed(2)}</span></p>
                            {orderData.store.gst_charge ? <p>+ {orderData.store.gst_title}: <span><LiaRupeeSignSolid />(%{orderData.store.gst_charge})</span></p> : '' }
                            <p className="total">Total Amount Payable: <span><LiaRupeeSignSolid />{total.toFixed(2)}</span></p>
                            <p className='cod'> <TiTickOutline className='cod-tick' /> Cash On Delivery</p>
                        </div>

                        <button onClick={() => { placeOrder(orderData.uid) }} className="track-order-btn mx-auto">Place Order</button>
                        
                        {/* Modal start */}
                        {/* <Modal show={showModal} onHide={handleClose} centered>
                            <Modal.Header closeButton>
                            <button onClick={handleBackClick}> <IoArrowBack size={25}/></button>
                            </Modal.Header>
                            <Modal.Body>
                                <div className="modal-step">
                                    <p>Your _Booking/Order_ Enquiry has been successfully sent to the _business/store_ owners.</p>
                                    <p><TiTickOutline size={40} color='green'/></p>
                                    <p>Contact store for confirmation.</p>
                                    <div className="contact-options">
                                        <span className='contact-options-icon'><img src={whatsapp_pnp} alt="what-app" /></span>
                                        <span className='contact-options-icon'><img src={call} alt="call" /></span>
                                    </div>
                                </div>
                                <div className="view-products-link">
                                    <IoArrowBack />
                                    <Link to={`/product/service/${id}`} onClick={handleClose} className='view-link'>View more Products/Services</Link>
                                </div>
                            </Modal.Body>
                            <Modal.Footer style={{fontStyle: 'italic'}}>
                             Thank you!
                            </Modal.Footer>
                        </Modal> */}
                        {/* modal end */}
                        <div className='btn-wrapper'>
                            <button onClick={handleBackClick}> <IoArrowBack /> Back</button>
                            <button onClick={handleBackClick}> Cancel </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default OrderPlace;