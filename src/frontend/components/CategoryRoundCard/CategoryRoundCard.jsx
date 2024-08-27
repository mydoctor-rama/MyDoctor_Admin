import React from 'react'
import './CategoryRoundCard.css';
import './mediaQuery.css';
import { config } from '../../../config';
import { Link } from 'react-router-dom';

function CategoryRoundCard({ category }) {
	return (

		<div className="category">
			<Link
				className="img-wrapper"
				to={category.list_type == 'List_type' ? `/sub-categories/list/${category.uid}` : `/sub-categories/${category.uid}`}>
				{category.new_tag ? <span className='tag-text'>{category.new_tag_text}</span> : ''}
				<img
					src={category.icon_img_path ? config.backEndBaseUrl + category.icon_img_path : config.backEndBaseUrl + config.placeHolderImage}
					className="category-icon" />
			</Link>
			<span className="category-label">{category.name}</span>
		</div>

	)
}

export default CategoryRoundCard