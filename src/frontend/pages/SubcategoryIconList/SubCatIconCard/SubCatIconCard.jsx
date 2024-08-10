import React from 'react'
import './SubCatIconCard.css'
import './mediaQuery.css'
import arrow from '../../../components/Assets/Images/arrow-forward.png'
import { Link } from 'react-router-dom'


const SubCatIconCard = ({ image, name, sub_category }) => {
  return (
    <Link to={"/stores/view/:id"} className='Sub-Cat-Icon-Card'>
      <div className="box-left card-box">
        <img src={image} alt="" />
        <p className='card-box-title'>{name}</p>
      </div>
      <div className="box-right card-box">
        <p className='card-box-num'>{sub_category > 0 ? sub_category : ""}</p>
        <img src={arrow} alt="" />
      </div>
    </Link>
  )
}

export default SubCatIconCard