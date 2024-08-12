import React from 'react'
import './StoresView.css'
import './mediaQuery.css'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import SearchBar from '../../components/SearchBar/SearchBar'
import image1 from '../../components/Assets/Images/card1.png'
import { sub_category_data } from '../../../ftdSubCatData.js'
import StoreViewCard from '../../components/StoreViewCard/StoreViewCard.jsx'
import EnquiryCard from './EnquiryCard/EnquiryCard.jsx'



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
            return (i === 4 ? <EnquiryCard /> : <StoreViewCard image={image1} id={i} />)
          })
        }
      </div>

      {/*modify sub-category for desktop screen layout*/}
      <div className='sub-category-desktop-only'>
        <div className='card1-container'>
          {
            sub_category_data.map((e, i) => {
              return (i !== 4 && <StoreViewCard key={i} image={image1} id={i} />)
            })
          }
        </div>
        <div className='enquiry-card-container'>
          <EnquiryCard />
        </div>
      </div>
      
    </>
  )
}

export default StoresView