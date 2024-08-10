import React from 'react'
import './SubCatCard.css'
import './mediaQuery.css'
import { Link } from 'react-router-dom'


const SubCatCard = ({ image, name, amount }) => {
  return (
    <Link to={"/stores/view/:id"} className='Sub-Cat-Card'>
      <img src={image} alt="" />
      <div className="detail">
        <p className="title">{name} ({amount})</p>
      </div>
    </Link>
  )
}

export default SubCatCard