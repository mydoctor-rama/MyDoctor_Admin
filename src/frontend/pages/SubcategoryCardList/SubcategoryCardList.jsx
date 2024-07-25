import React from 'react'
import './SubcategoryCardList.css'
import './mediaQuery.css'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import banner_image from '../../components/Assets/Images/banner1.png'
import Banner1 from '../../components/Banner1/Banner1'
import SearchBar from '../../components/SearchBar/SearchBar'
import Card2 from '../../components/Card2/Card2'
import image1 from '../../components/Assets/Images/card1.png'
import image2 from '../../components/Assets/Images/card2.png'
import { sub_category_data } from '../../../ftdSubCatData.js'


const SubcategoryCardList = () => {
  return (
    <>
      <MobileHeader title={"Category Detail"} />

      <div className='category-detail'>
        <Banner1 image={banner_image} />
        <SearchBar />
        <div className="sub-category">
          {sub_category_data.map((e, i) => {
            return <Card2 image={i % 3 === 0 ? image1 : image2} name={e.name} amount={e.sub_category} />
          })}
        </div>
      </div>
    </>
  )
}

export default SubcategoryCardList