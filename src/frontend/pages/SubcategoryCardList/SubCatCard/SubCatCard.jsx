import React from 'react'
import './SubCatCard.css'
import './mediaQuery.css'
import { Link } from 'react-router-dom'
import { config } from '../../../../config'

const SubCatCard = ({ category }) => {
  return (
    <Link to={`/stores/view/${category.uid}`} className='Sub-Cat-Card'>
      <img 
        src={category.cover_img_path? config.backEndBaseUrl + category.cover_img_path: config.backEndBaseUrl + config.placeHolderImage}
        alt="" />
      <div className="detail">
        <p className="title">{category.name} ({category.store_count})</p>
      </div>
    </Link>
  )
}

export default SubCatCard