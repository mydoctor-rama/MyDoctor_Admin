import React from 'react'
import './MobileHeader.css'
import arrow_back from '../Assets/Images/arrow_back.png';
import share from '../Assets/Images/share.png'
import { Link, useNavigate } from 'react-router-dom';

const MobileHeader = ({ title, link }) => {
	const navigate = useNavigate();

	const handleBackClick = () => {
		navigate(-1); // Go back to the previous page
	};

	return (
		<div className='mob_header'>
			<div className="header-left">
				<button onClick={handleBackClick} className="back-button">
					<img src={arrow_back} alt="back_arrow" />
				</button>
				<h3 className='header-left-title'>{title ? title : "Category"}</h3>
			</div>
			<div className="header-right">
				<img src={share} alt="Share" />
			</div>
		</div>
	)
}

export default MobileHeader