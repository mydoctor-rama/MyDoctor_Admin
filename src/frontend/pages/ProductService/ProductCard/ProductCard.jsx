import React, { useState } from 'react'
import './ProductCard.css'
import './MediaQuery.css';
import { MdOutlinePeopleOutline } from 'react-icons/md'
import { IoIosCall } from 'react-icons/io'
import { FaWhatsapp } from 'react-icons/fa6'
import { config } from '../../../../config';
import { Modal, Button } from 'react-bootstrap';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { leadsAdd } from '../../../../utils/apiCall';

const ProductCard = ({ product ,store }) => {
	const [show, setShow] = useState(false);
	const [name, setName] = useState('');
	const [phone, setPhone] = useState('');
	const [message, setMessage] = useState('');
	const [quantity, setQuantity] = useState(1);
	const incrementQuantity = () => {
		setQuantity(quantity + 1);
	};
	const decrementQuantity = () => {
		if (quantity > 1) {
			setQuantity(quantity - 1);
		}
	};

	let images = product.images
	let imageQuantities = product.images.length
	console.log(product);


	// query form modal
	const handleShow = () => setShow(true);
	const handleClose = () => setShow(false);


	const settings = {
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		arrows: false,
	};
	const user_id = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).uid : '';

	const handleCardClick = async () => {
		try {
			const result = await leadsAdd(user_id, product.uid, 'product'); // Assuming category.uid is the item_id
			console.log('Lead added:', result);
		} catch (error) {
			console.error('Error adding lead:', error);
		}
	};
    const user = JSON.parse(localStorage.getItem('user'));

	const handleSubmit = async (event) => {
		event.preventDefault();


		const enquiryData = {
			userId: user.uid,
			name,
			phone,
			message,
			storeId: product.store_id
		};

		try {
			const response = await fetch(`${config.backEndBaseUrl}api/user/enquiry/add`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(enquiryData),
			});

			if (!response.ok) {
				throw new Error('Network response was not ok');
			}

			const result = await response.json();
			console.log('Success:', result);
			if (result.status) {
				// toast.success('Enquiry Submitted', {
				//     position: 'top-center',
				// });
			}
			handleClose()
			setName('');
			setPhone('');
			setMessage('');
			//alert('Your enquiry has been sent successfully!');
		} catch (error) {
			console.error('Error:', error);
			//alert('There was an error sending your enquiry. Please try again later.');
		}
	};


	return (
		<div className='product-card'>
			<div className="upper-box">
				<div className="image-box">
					<Slider {...settings}>
						{
							images.map((img, index) => (
								<div key={index}>
									<img src={img && img.path ? config.backEndBaseUrl + img.path : config.backEndBaseUrl + config.placeHolderImage} alt="img" />
								</div>

							))
						}
					</Slider>
					<span>{imageQuantities} images</span>
				</div>
				<div className="product-details">
					<h5>{product.name}</h5>
					<p className='offer-price'>₹ {product.selling_price} <span>(- {product.discount}% oFF)</span> </p>
					<p className='original-price'>MRP <span>{product.price} </span> </p>

					<div className="cart-options">
						<button onClick={handleCardClick}>ADD TO CART</button>
						<div className="cart-change">
							<button className='cart-quantity' onClick={decrementQuantity}>-</button>
							<span>{quantity}</span>
							<button className='cart-quantity' onClick={incrementQuantity}>+</button>
						</div>
					</div>
					<h6 className='enquired-text'> <MdOutlinePeopleOutline className='enquired-icon' /> 4 people enquired </h6>
				</div>
			</div>
			<div className="lower-box">
				<div className="lower-box-inner">
					<div className="rows-action">
						<button> <IoIosCall /> Call Now</button>
						<p> <MdOutlinePeopleOutline /> {store.total_calls}</p>
					</div>
					<div className="rows-action">
						<button> <FaWhatsapp /> Chat Now</button>
						<p> <MdOutlinePeopleOutline /> {store.total_chats}</p>
					</div>
					<div className="rows-action">
						<button onClick={handleShow}>Send Enquiry</button>
						<p> <MdOutlinePeopleOutline /> {store.total_enquiries}</p>
					</div>
					<div className="rows-action">
						<button>Similar ▼</button>
						<p> 0 products</p>
					</div>
				</div>
			</div>
			{/* Modal */}
			<Modal show={show} onHide={handleClose} centered>
				<Modal.Header closeButton>
					<Modal.Title className="modal-title-custom">
						Send your queries
					</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<form >
						<input
							className='input-area-custom'
							type="text"
							placeholder='Enter your Name'
							onChange={(e) => setName(e.target.value)}
						/>
						<input
							className='input-area-custom'
							type="number"
							placeholder='Enter your Phone'
							onChange={(e) => setPhone(e.target.value)}
						/>
						<textarea
							className='input-area-custom'
							name=""
							id="message"
							placeholder='Enter your Message'
							onChange={(e) => setMessage(e.target.value)}
						></textarea>
						<Button variant="danger" onClick={handleSubmit} className='submit-button-custom'>
							Send Enquiry
						</Button>
					</form>
				</Modal.Body>
			</Modal>
			{/* modal end */}
		</div>
	)
}

export default ProductCard