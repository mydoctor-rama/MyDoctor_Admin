import React from 'react';
import "./home.css";
import HomeBanner from '../../components/HomeBanner/HomeBanner';
import SearchBar from '../../components/SearchBar/SearchBar';
function Home() {
    return (
        <div className='homeCon'>
            <HomeBanner />
            <SearchBar />


        </div>
    )
}

export default Home