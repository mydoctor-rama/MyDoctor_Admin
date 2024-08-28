import React, { useState, useRef, useEffect } from 'react';
import './StoreDetail.css';
import './mediaQuery.css';
import Slider from 'react-slick';
import { IoMdArrowBack } from "react-icons/io";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import image1 from '../../components/Assets/Images/card1.png';
import image2 from '../../components/Assets/Images/card2.png';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaHeart, FaStar } from 'react-icons/fa6';
import { CiShare2 } from 'react-icons/ci';
import fb from '../../components/Assets/Images/fb.png';
import { MdOutlinePeopleOutline, MdVerifiedUser } from 'react-icons/md';
import { sub_category_data } from '../../../ftdSubCatData.js'
import StoreViewCard from '../../components/StoreViewCard/StoreViewCard.jsx';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from "react-icons/hi";
import location from "../../components/Assets/Images/location.png";
import { useParams } from 'react-router-dom';
import { config } from '../../../config.js';

const StoreDetail = () => {
	const [showImage, setShowImage] = useState(false);
	const navigate = useNavigate();
	const listRefProducts = useRef(null);
	const listRefGallery = useRef(null);
	const listRef = useRef(null);

	const { id } = useParams();
	const [store, setStore] = useState([]);
	const [loadingStores, setLoadingStores] = useState(true);
	const [error, setError] = useState(null);

	const fetchStore = async (uid) => {
		try {
			const response = await fetch(`${config.backEndBaseUrl}api/store/${uid}`, {
				headers: {
					'Content-Type': 'application/json',
				},
				method: 'GET',
			});

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
			const result = await response.json();
			if (result.status) {
				let store = result.data;
				setStore(store);
			} else {
				setStore([]);
			}
		} catch (error) {
			console.error('Fetching stores failed', error);
			setError('Failed to load stores. Please try again later.');
		} finally {
			setLoadingStores(false);
		}
	};

	useEffect(() => {
		fetchStore(id);
	}, [id]);	


	const toggleImage = () => {
		setShowImage(prevShowImage => !prevShowImage);
	};

	const goBack = () => {
		navigate(-1);
	};

	const handleScrollProducts = (direction) => {
		if (direction === 'left') {
			listRefProducts.current.scrollBy({ left: -300, behavior: 'smooth' });
		} else {
			listRefProducts.current.scrollBy({ left: 300, behavior: 'smooth' });
		}
	};

	const handleScrollGallery = (direction) => {
		if (direction === 'left') {
			listRefGallery.current.scrollBy({ left: -300, behavior: 'smooth' });
		} else {
			listRefGallery.current.scrollBy({ left: 300, behavior: 'smooth' });
		}
	};

	const handleScroll = (direction) => {
		if (direction === 'left') {
			listRef.current.scrollBy({ left: -300, behavior: 'smooth' });
		} else {
			listRef.current.scrollBy({ left: 300, behavior: 'smooth' });
		}
	};
	// _________end

	const settings = {
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1
	};

	return (
		<div className='store-detail'>
			<div className="slider">
				<Slider {...settings}>
					<div className="image">
						<img src={image1} alt="banner_img" />
					</div>
					<div className="image">
						<img src={image2} alt="banner_img" />
					</div>
					<div className="image">
						<img src={image1} alt="banner_img" />
					</div>
				</Slider>
				<IoMdArrowBack onClick={() => goBack()} className='arrow' />
			</div>
			<div className="store-info">
				<div className="desk-screen-size">
					<div className="head">
						<div className="head-detail">
							<div className="bg-style"></div>
							<img src={image2} className='profile-pic' alt='profile_img' />
							<div className="name-detail">
								<h4>Quantum Brize</h4>
								<p>3000 Followers</p>
							</div>
						</div>
						<button className='follow-btn'>Follow</button>
					</div>
					<div className="store-actions">
						<div className="details">
							<p className='views-num'> <FaEye /> 40,000 views &#8226; 2000Days▼ </p>
						</div>
						<div className="actions">
							<CiShare2 />
							<FaHeart className='heart' />
						</div>
					</div>
					<div className="store-detail-des">
						<h2 className='store-name-title'>Quantum Brize Store<MdVerifiedUser className='verified-icon' /> </h2>
						<div className="description">
							<p className='store-des'>Short Description of the store Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text View More ▼</p>
							<p className='location'><img src={location} alt="" className='icon-location' /> Hyderabad, India</p>
							<div className='ratings-comment'>
								<div className="store-rating">
									<span className="rating-score">4.9 <FaStar /> </span>
									<span className="rating-comments">6 Comments ▼</span>
								</div>
							</div>
							<div className="enquiries">
								<button>Send Enquiry</button>
								<h6 className='enquired-text'> <MdOutlinePeopleOutline className='enquired-icon' /> 4 people enquired </h6>
							</div>
							<div className="discount">
								<div className="discount-box">
									<p>✅ Discount offer up to <span>20%</span></p>
								</div>
							</div>
						</div>
						<div className="icons-action">
							<div className="cols">
								<div className="icon-box-social">
									<span className="noti_num">15</span>
									<img src={fb} alt="" />
									<p>Facebook</p>
								</div>
								<div className="icon-box-social">
									<span className="noti_num">15</span>
									<img src={fb} alt="" />
									<p>Facebook</p>
								</div>
								<div className="icon-box-social">
									<span className="noti_num">15</span>
									<img src={fb} alt="" />
									<p>Facebook</p>
								</div>
								<div className="icon-box-social">
									<span className="noti_num">15</span>
									<img src={fb} alt="" />
									<p>Facebook</p>
								</div>
							</div>
							<div className="cols">
								<div className="icon-box-social">
									<span className="noti_num">15</span>
									<img src={fb} alt="" />
									<p>Facebook</p>
								</div>
								<div className="icon-box-social">
									<span className="noti_num">15</span>
									<img src={fb} alt="" />
									<p>Facebook</p>
								</div>
								<div className="icon-box-social">
									<span className="noti_num">15</span>
									<img src={fb} alt="" />
									<p>Facebook</p>
								</div>
								<div className="icon-box-social">
									<span className="noti_num">15</span>
									<img src={fb} alt="" />
									<p>Facebook</p>
								</div>
							</div>
						</div>
					</div>
					<div className={`image-showing ${showImage ? '' : 'db-none'}`}>
						<div onClick={() => toggleImage()} className="header-image">
							X
						</div>
						<img src={image1} alt="" />
					</div>
					<div className="gallery blurry-eff-sm-cards">
						<p>Gallery (6)</p>
						<div className="gallery-box" ref={listRefGallery}>
							<div className="gallery-images">
								{/* <span className={`left-side-blurry ${showLeftBlurryGallery ? '' : 'db-none'}`}></span>
                <span className={`right-side-blurry ${showRightBlurryGallery ? '' : 'db-none'}`}></span> */}
								{sub_category_data.map((e, i) => (
									<div key={i} onClick={() => toggleImage()} className="image-show">
										<img src={image1} alt="" />
									</div>
								))}
							</div>
						</div>
						<div className="navigation-buttons">
							<button className="button" onClick={() => handleScrollGallery('left')}><HiArrowNarrowLeft /></button>
							<button className="button" onClick={() => handleScrollGallery('right')}>< HiArrowNarrowRight /></button>
						</div>
					</div>
					<div className="product-list blurry-eff-sm-cards">
						<p>Products/Services(6)</p>
						<div className="products" ref={listRefProducts}>
							{sub_category_data.map((e, i) => (
								<Link key={i} to={`/product-service/${i}`} onClick={() => toggleImage()} className="product-item">
									<img src={image1} alt="" />
									<p>$ 250.00 (5% OFF)</p>
								</Link>
							))}
						</div>
						<div className="navigation-buttons">
							<button className="button" onClick={() => handleScrollProducts('left')}><HiArrowNarrowLeft /></button>
							<button className="button" onClick={() => handleScrollProducts('right')}>< HiArrowNarrowRight /></button>
						</div>
					</div>
					<div className="opening-hours">
						<h5>Mon - Sun open 24 Hours ▼</h5>
						<p>Short Description of the store Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text View More ▼</p>
					</div>
				</div>
				<div className="similar-store-wrap">
					<div className="heading">
						<h4>Similar Store (56)</h4>
						<p className='see-all'>See all {'>'}</p>
					</div>
					<div className="similar-store blurry-eff-big-cards">
						{/* <div className="list-stores" ref={listRef}>
							{sub_category_data.map((e, i) => (
								<StoreViewCard key={i} image={image1} id={i} className="card-1" />
							))}
						</div> */}
						<div className="navigation-buttons">
							<button className="button" onClick={() => handleScroll('left')}><HiArrowNarrowLeft /></button>
							<button className="button" onClick={() => handleScroll('right')}>< HiArrowNarrowRight /></button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default StoreDetail;
