import React, { useEffect } from 'react';
import search_icon from '../Assets/Images/red_search.png';
import './SearchBar.css';
import './mediaQuery.css';

const SearchBar = ({ searchItem, setSearchItem }) => {
	// useEffect(() => {
	// 	const header = document.getElementById("myHeader");
	// 	const sticky = header.offsetTop;

	// 	const handleScroll = () => {
	// 		if (window.scrollY > sticky) {
	// 			header.classList.add("sticky");
	// 		} else {
	// 			header.classList.remove("sticky");
	// 		}
	// 	};

	// 	window.addEventListener("scroll", handleScroll);
	// 	return () => window.removeEventListener("scroll", handleScroll);
	// }, []);
	return (
		<div id="myHeader" className='search-bar'>
			<img src={search_icon} alt="search_icon" />
			<input type="text" placeholder='Search here..' value={searchItem} onChange={(e) => setSearchItem(e.target.value)} />
		</div>
	);
};

export default SearchBar;
