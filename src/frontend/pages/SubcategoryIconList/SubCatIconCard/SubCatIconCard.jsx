import React from 'react'
import './SubCatIconCard.css'
import './mediaQuery.css'
import arrow from '../../../components/Assets/Images/arrow-forward.png'
import { Link } from 'react-router-dom'
import { config } from '../../../../config'

const SubCatIconCard = ({ category }) => {
	return (
		<Link to={`/stores/view/${category.uid}`} className='Sub-Cat-Icon-Card'>
			<div className="box-left card-box">
				<img className='category_img' src={category.icon_img_path ? config.backEndBaseUrl + category.icon_img_path : config.backEndBaseUrl + config.placeHolderImage} alt="" />
				<p className='card-box-title'>{category.name}</p>
			</div>
			<div className="box-right card-box">
				<p className='card-box-num'>{category.store_count > 0 ? category.store_count : ""}</p>
				<img src={arrow} alt="" />
			</div>
		</Link>
	)
}

export default SubCatIconCard