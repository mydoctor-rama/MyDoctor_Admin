import React from 'react'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import { sub_category_data } from '../../../ftdSubCatData.js'
import Card1 from '../../components/Card1/Card1'
import SearchBar from '../../components/SearchBar/SearchBar.jsx'
import './SubcategoryIconList.css'
import './mediaQuery.css'


const SubcategoryIconList = () => {
  
  return (
    <>
      <MobileHeader />
      <div className='search'>
        <SearchBar />
      </div>
      <div className='category'>
        {
          sub_category_data.map((e) => {
            return <Card1 image={e.image} name={e.name} sub_category={e.sub_category} />
          })
        }
      </div>
    </>
  )
}

export default SubcategoryIconList