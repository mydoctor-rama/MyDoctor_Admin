import React from 'react'
import './MobileHeader.css'
import arrow_back from '../Assets/Images/arrow_back.png';
import share from '../Assets/Images/share.png'
import { Link } from 'react-router-dom';

const MobileHeader = ({ title , link}) => {


	return (
		<div className='mob_header'>
			<div className="header-left">
				<Link to={link ? link : '/'}>
					<img src={arrow_back} alt="back_arrow" />
				</Link>
				<h3 className='header-left-title'>{title ? title : "Category"}</h3>
			</div>
			<div className="header-right">
				<img src={share} alt="" />
			</div>
		</div>
	)
}

export default MobileHeader