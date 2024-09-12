import React, { useState, useEffect } from 'react';
import './StoreViewCard.css';
import './mediaQuery.css';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaStar } from 'react-icons/fa6';
import verified from "../Assets/Images/verified.png";
import location from "../Assets/Images/location.png";
import { config } from '../../../config';
// import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { leadsAdd } from '../../../utils/apiCall'; // Import leadsAdd function

const StoreViewCard = ({ store, saved }) => {
    const navigate = useNavigate();
    let user = JSON.parse(localStorage.getItem('user'));

    const storeDetail = async (id) => {
        try {
            const result = await leadsAdd(user.uid, id, 'store'); // Assuming id is the store_id
            console.log('Lead added:', result);
        } catch (error) {
            console.error('Error adding lead:', error);
        }
        navigate(`/store/${id}`);
    };

    let covers = store.images.cover || [];
    let comments = store.comments || [];
    const totalRatings = comments.reduce((sum, comment) => sum + comment.rating, 0);
    const averageRating = comments.length > 0 ? (totalRatings / comments.length).toFixed(1) : 0;
    const storeTime = store.time
    const isOpenNow = (fromTime, toTime) => {
        const currentTime = new Date();
        const currentHours = currentTime.getHours();
        const currentMinutes = currentTime.getMinutes();
        // Convert 'fromTime' and 'toTime' to hours and minutes
        const [fromHours, fromMinutes] = fromTime.split(':').map(Number);
        const [toHours, toMinutes] = toTime.split(':').map(Number);
        // Compare current time with opening and closing hours
        const currentTotalMinutes = currentHours * 60 + currentMinutes;
        const fromTotalMinutes = fromHours * 60 + fromMinutes;
        const toTotalMinutes = toHours * 60 + toMinutes;

        return currentTotalMinutes >= fromTotalMinutes && currentTotalMinutes < toTotalMinutes;
    };


    // Determine if the store is already saved
    // const [isSaved, setIsSaved] = useState(false);

    // useEffect(() => {
    //     if (saved) {
    //         setIsSaved(saved.includes(store.uid));
    //     }
    // }, [saved, store.uid]);

    // const handleStoreSave = async (store_id, user_id) => {
    //     try {
    //         const response = await fetch(`${config.backEndBaseUrl}api/store/save/${store_id}`, {
    //             method: 'put',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             body: JSON.stringify({ userId: user_id }),
    //         });

    //         if (!response.ok) {
    //             throw new Error(`HTTP error! status: ${response.status}`);
    //         }

    //         const result = await response.json();

    //         if (result.status) {
    //             setIsSaved(prevState => !prevState); // Toggle the saved state
    //         } else {
    //             toast.error('Failed to save store. Please try again.', {
    //                 position: 'top-center',
    //                 duration: 5000,
    //             });
    //         }
    //     } catch (error) {
    //         console.error('Error saving store:', error);
    //         toast.error('An error occurred while saving the store.', {
    //             position: 'top-center',
    //             duration: 5000,
    //         });
    //     }
    // };

    return (
        <div className="card-1" onClick={() => storeDetail(store.uid)}>
            <div className="store-card">
                <div className="store-image">
                    <img
                        src={
                            covers.length > 0 ?
                                covers[0].path ?
                                    config.backEndBaseUrl + covers[0].path
                                    : config.backEndBaseUrl + config.placeHolderImage
                                : config.backEndBaseUrl + config.placeHolderImage
                        }
                        alt="Store"
                    />
                    {store.is_verified ? (
                        <div className="store-verified">
                            <img src={verified} alt="" className='icon-shield' />
                            <span>Verified</span>
                        </div>
                    ) : ''}
                </div>
                <div className="store-infos">
                    <h2 className="store-name">{store.name}</h2>
                    <p className="store-location">
                        <img src={location} alt="" className='icon-location' />
                        {store.address.area}, {store.address.city}, {store.address.state}
                    </p>
                    <div className="store-rating">
                        <span className="rating-score">
                            {averageRating} <FaStar />
                        </span>
                        <span className="rating-comments">{comments.length} Comments</span>
                    </div>
                    <div className="store-offers">
                        {store.offer && (
                            <span className="offer-discount">
                                ✅ {store.offer.title} <span className="discount">{store.offer.discount}%</span>
                            </span>
                        )}
                        <span className="offer-products">🛒 {store.product_count} Products Available</span>
                    </div>
                    <button onClick={() => storeDetail(store.uid)} className="view-details-btn">
                        View Details
                    </button>
                    {storeTime && storeTime.length > 0
                        ? storeTime
                            .map((item, index) => {
                                const isOpen = isOpenNow(item.from_time, item.to_time);
                                return (

                                    <span key={index} className='open-close' style={{ backgroundColor: isOpen ? 'green' : 'red' }}>
                                        {isOpen ? 'Open' : 'Closed'}
                                    </span>
                                );
                            })
                        : null}
                </div>
                {/* <div className="save-icon" onClick={() => handleStoreSave(store.uid, user.uid)}>
                    {isSaved ? <AiFillHeart /> : <AiOutlineHeart />}
                </div> */}
                <div className="card-style1"></div>
                <div className="card-style2"></div>
            </div>
            <div className="card-details">
                <p className='bottom_dets'><FaEye />624323 views</p>
                <span></span>
                <p className='bottom_dets'>20 calls</p>
                <span></span>
                <p className='bottom_dets'>18 chats</p>
                <span></span>
                <p className='bottom_dets'>12 orders</p>
                <span></span>
                <p className='bottom_dets'>12 enquiry</p>
            </div>
        </div>
    );
}

export default StoreViewCard;