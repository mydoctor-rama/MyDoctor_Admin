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

const ProductCard = ({ product }) => {
	const [show, setShow] = useState(false);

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
						<p> <MdOutlinePeopleOutline /> 200</p>
					</div>
					<div className="rows-action">
						<button> <FaWhatsapp /> Chat Now</button>
						<p> <MdOutlinePeopleOutline /> 200</p>
					</div>
					<div className="rows-action">
						<button onClick={handleShow}>Send Enquiry</button>
						<p> <MdOutlinePeopleOutline /> 200</p>
					</div>
					<div className="rows-action">
						<button>Similar ▼</button>
						<p> 10 products</p>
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
					<form>
						<input
							className='input-area-custom'
							type="text"
							placeholder='Enter your Name'
						/>
						<input
							className='input-area-custom'
							type="number"
							placeholder='Enter your Phone'
						/>
						<textarea
							className='input-area-custom'
							name=""
							id="message"
							placeholder='Enter your Message'
						></textarea>
						<Button variant="danger" onClick={handleClose} className='submit-button-custom'>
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