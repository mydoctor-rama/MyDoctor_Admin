import React from 'react'
import './SubcategoryCardList.css'
import './mediaQuery.css'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import banner_image from '../../components/Assets/Images/banner1.png'
import SearchBar from '../../components/SearchBar/SearchBar'
import SubCatCard from './SubCatCard/SubCatCard.jsx'
import image1 from '../../components/Assets/Images/card1.png'
import image2 from '../../components/Assets/Images/card2.png'
import { sub_category_data } from '../../../ftdSubCatData.js'
import { Link } from 'react-router-dom'


const SubcategoryCardList = () => {
  return (
    <>
      <MobileHeader title={"Category Detail"} />

      <div className='category-detail'>
        <Link className='banner-1'>
          <img src={banner_image} alt="" />
        </Link>
        <SearchBar />
        <div className="sub-category">
          <div className="bg-style"></div>
          <div className="bg-style2"></div>
          <div className="bg-style3"></div>
          {sub_category_data.map((e, i) => {
            return <SubCatCard image={i % 3 === 0 ? image1 : image2} name={e.name} amount={e.sub_category} />
          })}
        </div>
      </div>
    </>
  )
}

export default SubcategoryCardList