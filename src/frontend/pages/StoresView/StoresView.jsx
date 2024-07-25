import React from 'react'
import './StoresView.css'
import './mediaQuery.css'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import SearchBar from '../../components/SearchBar/SearchBar'
import image1 from '../../components/Assets/Images/card1.png'
import { sub_category_data } from '../../../ftdSubCatData.js'
import Card3 from '../../components/Card3/Card3'
import Card4 from '../../components/Card4/Card4'



const StoresView = () => {


  return (
    <>
      <MobileHeader title={"SubCategory"} />
      <div className='search'>
        <SearchBar />
      </div>
      <div className='sub-category'>
        {
          sub_category_data.map((e, i) => {
            return (i === 4 ? <Card4 /> : <Card3 image={image1} id={i} />)
          })
        }
      </div>

      {/*modify sub-category for desktop screen layout*/}
      <div className='sub-category-desktop-only'>
        <div className='card3-container'>
          {
            sub_category_data.map((e, i) => {
              return (i !== 4 && <Card3 key={i} image={image1} id={i} />)
            })
          }
        </div>
        <div className='card4-container'>
          <Card4 />
        </div>
      </div>
      
    </>
  )
}

export default StoresView