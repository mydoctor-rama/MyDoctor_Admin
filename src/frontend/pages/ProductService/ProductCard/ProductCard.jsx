import React, { useState } from 'react'
import './ProductCard.css'
import './MediaQuery.css';
import { MdOutlinePeopleOutline } from 'react-icons/md'
import { IoIosCall } from 'react-icons/io'
import { FaWhatsapp } from 'react-icons/fa6'
import { config } from '../../../../config';

const ProductCard = ({ product }) => {
	const [quantity, setQuantity] = useState(1);
	const incrementQuantity = () => {
		setQuantity(quantity + 1);
	};
	const decrementQuantity = () => {
		if (quantity > 1) {
			setQuantity(quantity - 1);
		}
	};

	return (
		<div className='product-card'>
			<div className="upper-box">
				<div className="card-style1"></div>
				<div className="card-style2"></div>

				<div className="image-box">
					<img src={product.images && product.images.length > 0 ? config.backEndBaseUrl + product.images[0].path : config.backEndBaseUrl + config.placeHolderImage} alt="" />
					<span>1 image</span>
				</div>
				<div className="product-details">
					<h5>{product.name}</h5>
					<p className='offer-price'>₹ {product.selling_price} <span>(- {product.discount}% oFF)</span> </p>
					<p className='original-price'>MRP <span>{product.price} </span> </p>

					<div className="cart-options">
						<button>ADD TO CART</button>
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
						<button>Send Enquiry</button>
						<p> <MdOutlinePeopleOutline /> 200</p>
					</div>
					<div className="rows-action">
						<button>Similar ▼</button>
						<p> 10 products</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default ProductCard