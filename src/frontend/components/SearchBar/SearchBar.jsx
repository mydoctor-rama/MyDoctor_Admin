import React from 'react'
import search_icon from '../Assets/Images/red_search.png'
import './SearchBar.css'
import './mediaQuery.css'


const SearchBar = ({searchItem,setSearchItem}) => {


  return (
    <div className='search-bar'>
        <img src={search_icon} alt="search_icon"/>
      <input type="text" placeholder='Search here..' value={searchItem} onChange={(e) => setSearchItem(e.target.value)}/> 
    </div>
  )
}

export default SearchBar