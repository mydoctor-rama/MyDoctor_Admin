import React from 'react'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import { sub_category_data } from '../../../ftdSubCatData.js'
import SubCatIconCard from './SubCatIconCard/SubCatIconCard.jsx'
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
            return <SubCatIconCard image={e.image} name={e.name} sub_category={e.sub_category} />
          })
        }
      </div>
    </>
  )
}

export default SubcategoryIconList