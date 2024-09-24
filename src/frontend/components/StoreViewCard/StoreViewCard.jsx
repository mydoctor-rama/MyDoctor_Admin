import React, { useState, useEffect } from 'react';
import './StoreViewCard.css';
import './mediaQuery.css';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaStar } from 'react-icons/fa6';
import verified from "../Assets/Images/verified.png";
import location from "../Assets/Images/location.png";
import { config } from '../../../config';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { leadsAdd } from '../../../utils/apiCall'; // Import leadsAdd function

const StoreViewCard = ({ store, saved ,categoryId}) => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const storeDetail = async (id) => {
        try {
            const result = await leadsAdd(user.uid, id, 'store'); // Assuming id is the store_id
            console.log('Lead added:', result);
        } catch (error) {
            console.error('Error adding lead:', error);
        }
        navigate(`/store/${id}`);
    };

    const handleCardClick = (e) => {
        e.stopPropagation(); // Prevent the click event from bubbling up
        storeDetail(store.uid);
    };

    const handleButtonClick = (e) => {
        localStorage.removeItem('cat_uid');
        localStorage.setItem('cat_uid', categoryId);
        e.stopPropagation(); // Prevent the click event from bubbling up
        storeDetail(store.uid);


    };

    let covers = store.images.cover || [];
    let comments = store.comments || [];
    const totalRatings = comments.reduce((sum, comment) => sum + comment.rating, 0);
    const averageRating = comments.length > 0 ? (totalRatings / comments.length).toFixed(1) : 0;
    const storeTime = store.time;

    const isOpenNow = (fromTime, toTime) => {
        const currentTime = new Date();
        const currentHours = currentTime.getHours();
        const currentMinutes = currentTime.getMinutes();
        const [fromHours, fromMinutes] = fromTime.split(':').map(Number);
        const [toHours, toMinutes] = toTime.split(':').map(Number);
        const currentTotalMinutes = currentHours * 60 + currentMinutes;
        const fromTotalMinutes = fromHours * 60 + fromMinutes;
        const toTotalMinutes = toHours * 60 + toMinutes;

        return currentTotalMinutes >= fromTotalMinutes && currentTotalMinutes < toTotalMinutes;
    };

    return (
        <div className="card-1" onClick={handleCardClick}>
            <div className="store-card">
                <div className="store-image">
                    <img
                        src={
                            covers.length > 0 ? 
                                (covers[0].path ? config.backEndBaseUrl + covers[0].path : config.backEndBaseUrl + config.placeHolderImage) 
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
                        {store.address.area}, {store.address.near_by}, {store.address.city}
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
                        {
                            store.product_count > 0 && (<span className="offer-products">🛒 {store.product_count} Products Available</span>)
                        }
                    </div>
                    <button onClick={handleButtonClick} className="view-details-btn">
                        View Details
                        {storeTime && storeTime.length > 0
                            ? storeTime.map((item, index) => {
                                const isOpen = isOpenNow(item.from_time, item.to_time);
                                return (
                                    <span key={index} className='open-close' style={{ backgroundColor: isOpen ? 'green' : 'red' }}>
                                        {isOpen ? 'Open' : 'Closed'}
                                    </span>
                                );
                            })
                            : null}
                    </button>
                </div>
            </div>
            <div className="card-details">
                <p className='bottom_dets'><FaEye />{store.total_unique_views} views</p>
                <span></span>
                <p className='bottom_dets'>{store.total_calls} calls</p>
                <span></span>
                <p className='bottom_dets'>{store.total_chats} chats</p>
                <span></span>
                <p className='bottom_dets'>0 orders</p>
                <span></span>
                <p className='bottom_dets'>{store.total_enquiries} enquiry</p>
            </div>
        </div>
    );
}

export default StoreViewCard;
