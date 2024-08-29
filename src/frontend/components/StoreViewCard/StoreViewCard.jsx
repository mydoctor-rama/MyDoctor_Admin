import React from 'react'
import './StoreViewCard.css'
import './mediaQuery.css'
import { useNavigate } from 'react-router-dom';
import { FaEye, FaStar } from 'react-icons/fa6';
import { CiHeart } from "react-icons/ci";
import verified from "../Assets/Images/verified.png";
import location from "../Assets/Images/location.png";
import { config } from '../../../config';
import { Category } from '@mui/icons-material';

const StoreViewCard = ({ store }) => {
	const navigate = useNavigate();

	const storeDetail = (id) => {
		navigate(`/store/details/${id}`)
	};

	let covers = store.images.cover || []

	

	return (
		<div className="card-1">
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
						alt="Store" />

					{
						store.is_verified ? <div className="store-verified">
							<img src={verified} alt="" className='icon-shield' />
							<span>Verified</span>

						</div> : ''
					}

				</div>
				<div className="store-infos">
					<h2 className="store-name">{store.name}</h2>
					<p className="store-location"><img src={location} alt="" className='icon-location' />{store.address.area}, {store.address.city}, {store.address.state}</p>
					<div className="store-rating">
						<span className="rating-score">4.9 <FaStar /> </span>
						<span className="rating-comments">6 Comments</span>
					</div>
					<div className="store-offers">
						{
							store.offer ? (
								<span className="offer-discount">
									✅ {store.offer.title} <span className="discount">{store.offer.discount}%</span>
								</span>
							) : ''
						}
						<span className="offer-products">🛒 {store.product_count} Products Available</span>
					</div>
					<button onClick={() => storeDetail(store.uid)} className="view-details-btn">View Details</button>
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