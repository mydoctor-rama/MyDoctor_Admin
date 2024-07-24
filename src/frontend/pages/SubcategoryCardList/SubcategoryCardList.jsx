import React from 'react'
import './SubcategoryCardList.css'
import Header from '../../components/Header/Header'
import banner_iamge from '../../components/Assets/Images/banner1.png'
import Banner1 from '../../components/Banner1/Banner1'
import SearchBar from '../../components/SearchBar/SearchBar'
import Card2 from '../../components/Card2/Card2'
import image1 from '../../components/Assets/Images/card1.png'
import image2 from '../../components/Assets/Images/card2.png'

import { category_data } from '../../../data'
const SubcategoryCardList = () => {
  return (
    <div className='category-detail'>
        <Header title={"Category Detail"}/>
        <Banner1 image={banner_iamge}/>
        <SearchBar/>
        <div className="sub-category">
       { category_data.map((e,i)=>{
            return <Card2 image={i%3===0?image1:image2} name={e.name} amount={e.sub_category}/>
          })}
        </div>
    </div>
  )
}

export default SubcategoryCardList