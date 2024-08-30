import React, { useState, useRef, useEffect } from 'react';
import './StoreDetail.css';
import './mediaQuery.css';
import Slider from 'react-slick';
import { IoMdArrowBack } from "react-icons/io";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import image1 from '../../components/Assets/Images/card1.png';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaHeart, FaStar } from 'react-icons/fa6';
import { CiShare2 } from 'react-icons/ci';
import { MdOutlinePeopleOutline, MdVerifiedUser } from 'react-icons/md';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from "react-icons/hi";
import location from "../../components/Assets/Images/location.png";
import { useParams } from 'react-router-dom';
import { config } from '../../../config.js';
import Spinner from 'react-bootstrap/Spinner';
import MobileHeader from '../../components/MobileHeader/MobileHeader';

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
	const [banners, setBanners] = useState([])
	const [logo, setLogo] = useState([])
	const [gallery, setGallery] = useState([])
	const [products, setProducts] = useState([])
	const [offer, setOffers] = useState(null)
	const [address, setAddress] = useState(null)
	const [details, setDetails] = useState(null)
	const [time, setTime] = useState(null)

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
				let images = store.images
				setStore(store);
				setDetails(store.details)
				setTime(store.time)
				setAddress(store.address)
				setOffers(store.offer)
				setProducts(store.products)
				setBanners(images.banner)
				setLogo(images.logo)
				setGallery(images.gallery)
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
	const convertTo12HourFormat = (time) => {
		let [hours, minutes] = time.split(':');
		hours = parseInt(hours);
		const ampm = hours >= 12 ? 'PM' : 'AM';
		hours = hours % 12 || 12; // Convert to 12-hour format
		return `${hours}:${minutes} ${ampm}`;
	};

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
	const handleShare = async () => {
		if (navigator.share) {
			try {
				await navigator.share({
					title: 'Adilabad store',
					text: 'Shop Now',
					url: `/store/details/${id}`,
				});
				// console.log('Content shared successfully');
			} catch (error) {
				console.error('Error sharing:', error);
			}
		} else {
			alert('Cannot Share .');
		}
	};

	const settings = {
		dots: true,
		infinite: banners && banners.length > 1, // Disable infinite loop if there's only one slide
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
	};

	const [isDropdownOpen, setIsDropdownOpen] = useState(false);

	const toggleDropdown = () => {
		setIsDropdownOpen(!isDropdownOpen);
	};

	if (loadingStores) {
		return (
			<>
				<MobileHeader title={"Store"} />
				<div className='loading-container'>
					<Spinner animation="border" />
				</div>;
			</>
		)
	}


	return (
		<div className='store-detail'>
			<div className="slider">
				<Slider {...settings}>
					{
						banners && banners.length > 0 ? banners.map((item, index) => (
							<div className="image">
								<img src={item.path ? config.backEndBaseUrl + item.path : config.backEndBaseUrl + config.placeHolderImage} alt="banner_img" />
							</div>
						)) :
							<div className="image">
								<img src={config.backEndBaseUrl + config.placeHolderImage} alt="banner_img" />
							</div>
					}

				</Slider>
				<IoMdArrowBack onClick={() => goBack()} className='arrow' />
			</div>
			<div className="store-info">
				<div className="desk-screen-size">
					<div className="head">
						<div className="head-detail">
							<div className="bg-style"></div>
							<img src={logo && logo.length > 0 ? config.backEndBaseUrl + logo[0].path : config.backEndBaseUrl + config.placeHolderImage} className='profile-pic' alt='profile_img' />
							<div className="name-detail">
								<h4>{store.name}</h4>
								<p>3000 Followers</p>
							</div>
						</div>
						<button className='follow-btn'>Follow</button>
					</div>
					<div className="store-actions">
						<div className="details">
							<p className='views-num'> <FaEye /> 40,000 views &#8226; 20Days▼ </p>
						</div>
						<div className="actions">
							<CiShare2 onClick={handleShare} />
							<FaHeart className='heart' />
						</div>
					</div>
					<div className="store-detail-des">
						<h2 className='store-name-title'>{store.name} {store.is_verified == 1 ? <MdVerifiedUser className='verified-icon' /> : ''} </h2>
						<div className="description">
							<div className='store-des' dangerouslySetInnerHTML={{ __html: store.short_desc }}></div>
							<p className='location'>
								<img src={location} alt="" className='icon-location' />
								{address ? `${address.city}, ${address.state}` : null}
							</p>
							{
								offer && offer.title && offer.discount ? (
									<div className="discount">
										<div className="discount-box">
											<p>✅ {offer.title} <span>{offer.discount}%</span></p>
										</div>
									</div>
								) : null
							}

						</div>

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

						<div className="icons-action">
							{
								details.map((item, index) => {
									let img = ''
									switch (item.type) {
										case 'facebook':
											img = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShE432V2K8x-pkqSVX_dWQQ0rMTEYlYVYjYg&s';
											break;
										case 'twitter':
											img = 'https://toppng.com/uploads/preview/twitter-x-new-logo-round-icon-png-11692480241tdbz6jparr.webp';
											break;
										case 'instagram':
											img = 'https://cdn4.iconfinder.com/data/icons/social-messaging-ui-color-shapes-2-free/128/social-instagram-new-circle-512.png';
											break;
										case 'website':
											img = 'https://icons.veryicon.com/png/o/miscellaneous/smart-icon-library/internet-61.png';
											break;
										case 'upi':
											img = 'https://cdn.iconscout.com/icon/free/png-256/free-upi-logo-icon-download-in-svg-png-gif-file-formats--unified-payments-interface-payment-money-transfer-logos-icons-1747946.png?f=webp&w=256';
											break;
										case 'mail':
											img = 'https://www.freeiconspng.com/uploads/email-icon--circle-iconset--martz90-8.png';
											break;
										case 'youtube':
											img = 'https://www.pngitem.com/pimgs/m/11-114700_youtube-red-circle-youtube-circle-icon-png-transparent.png';
											break;
										case 'map':
											img = 'https://cdn-icons-png.flaticon.com/512/235/235861.png';
											break;
										case 'phone':
											img = 'https://cdn-icons-png.freepik.com/512/5585/5585856.png';
											break;
										case 'whatsapp':
											img = 'https://cdn2.iconfinder.com/data/icons/social-messaging-ui-color-shapes-2-free/128/social-whatsapp-circle-512.png';
											break;
										case 'others':
											img = 'https://cdn-icons-png.flaticon.com/512/341/341077.png';
											break;

										default:
											img = '';
									}
									return (
										<Link className="icon-box-social" key={index} to={`${item.value}`}>
											{/* <span className="noti_num">15</span> */}
											<img src={img} alt="" />
											<p>{item.title}</p>
										</Link>
									)
								})
							}
						</div>
					</div>
					<div className={`image-showing ${showImage ? '' : 'db-none'}`}>
						<div onClick={() => toggleImage()} className="header-image">
							X
						</div>
						<img src={image1} alt="" />
					</div>
					<div className="gallery blurry-eff-sm-cards">
						<p>Gallery ({gallery ? gallery.length : 0})</p>
						<div className="gallery-box" ref={listRefGallery}>
							<div className="gallery-images">
								{
									gallery && gallery.length > 0 ?
										gallery.map((item, index) => (
											<div key={index} onClick={() => toggleImage()} className="image-show">
												<img src={item.path ? config.backEndBaseUrl + item.path : config.backEndBaseUrl + config.placeHolderImage} alt="banner_img" />
											</div>
										)) :
										null
								}
							</div>
						</div>
						<div className="navigation-buttons">
							<button className="button" onClick={() => handleScrollGallery('left')}><HiArrowNarrowLeft /></button>
							<button className="button" onClick={() => handleScrollGallery('right')}>< HiArrowNarrowRight /></button>
						</div>
					</div>
					<div className="product-list blurry-eff-sm-cards">
						<p>Products/Services ({products ? products.length : 0})</p>
						<div className="products" ref={listRefProducts}>
							{
								products && products.length > 0 ?
									products.map((item, index) => (
										<Link key={index} to={`/product/service/${id}`} onClick={() => toggleImage()} className="product-item">
											<span className='product_name'>{item.name}</span>
											<img
												src={item.images && item.images.length > 0 ? config.backEndBaseUrl + item.images[0].path : config.backEndBaseUrl + config.placeHolderImage}
												alt="" />
											<p>₹ {item.price} ({item.discount}% OFF)</p>
										</Link>
									)) :
									null
							}
						</div>
						<div className="navigation-buttons">
							<button className="button" onClick={() => handleScrollProducts('left')}><HiArrowNarrowLeft /></button>
							<button className="button" onClick={() => handleScrollProducts('right')}>< HiArrowNarrowRight /></button>
						</div>
					</div>
					<div className="opening-hours">
						<h5 onClick={toggleDropdown}>
							Store Timimg {isDropdownOpen ? '▲' : '▼'}
						</h5>
						{isDropdownOpen && (
							<ul className="opening-hours-list">
								{
									time && time.length > 0 ? time.map((item, index) => (
										<li key={index}>
											<strong>{item.day} : </strong>
											<span><b>{convertTo12HourFormat(item.from_time)}</b> - <b>{convertTo12HourFormat(item.to_time)}</b></span>
										</li>
									)): null
								}
							</ul>
						)}
						<div dangerouslySetInnerHTML={{ __html: store.long_desc }}></div>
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
						{
							products && products.length > 0 ?
								products.map((item, index) => (
									<Link key={index} to={`/product-service/${item.uid}`} onClick={() => toggleImage()} className="product-item">
										<img
											src={item.images && item.images.length > 0 ? config.backEndBaseUrl + item.images[0].path : config.backEndBaseUrl + config.placeHolderImage}
											alt="" />
										<p>₹ {item.price} ({item.discount}% OFF)</p>
									</Link>
								)) :
								null
						}
						<div className="navigation-buttons">
							<button className="button" onClick={() => handleScroll('left')}><HiArrowNarrowLeft /></button>
							<button className="button" onClick={() => handleScroll('right')}>< HiArrowNarrowRight /></button>
						</div>
					</div>
				</div>
			</div>
		</div >
	);
};

export default StoreDetail;
