import React from 'react'
import './StoreViewCard.css'
import './mediaQuery.css'
import { useNavigate } from 'react-router-dom';
import { FaEye, FaStar } from 'react-icons/fa6';
import { CiHeart } from "react-icons/ci";
import verified from "../Assets/Images/verified.png";
import location from "../Assets/Images/location.png";


const StoreViewCard = ({ image, id }) => {
  const navigate = useNavigate();

  const storeDetail = (id) => {
    navigate(`/store/details/${id}`)
  };

  return (
    <div className="card-1">
      <div className="store-card">
        <div className="store-image">
          <img src={image} alt="Store" />
          <div className="store-verified">
            <img src={verified} alt="" className='icon-shield'/>
            <span>Verified 3-jan-2024</span>
          </div>
        </div>
        <div className="store-infos">
          <h2 className="store-name">Quantum Brize Store</h2>
          <p className="store-location"><img src={location} alt="" className='icon-location'/> Ula, Howrah, Kolkata</p>
          <div className="store-rating">
            <span className="rating-score">4.9 <FaStar /> </span>
            <span className="rating-comments">6 Comments</span>
          </div>
          <div className="store-offers">
            <span className="offer-discount">✅ Discount offer up to 20%</span>
            <span className="offer-products">🛒 12 Products Available</span>
          </div>
          <button onClick={() => storeDetail(id)} className="view-details-btn">View Details</button>
        </div>
        <div className="save-icon"><CiHeart /></div>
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

export default StoreViewCard