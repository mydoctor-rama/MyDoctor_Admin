import React from 'react';
import "./home.css";
import HomeBanner from '../../components/HomeBanner/HomeBanner';
import SearchBar from '../../components/SearchBar/SearchBar';
import HomeCategoryRoundCard from '../../components/HomeCategoryRoundCard/HomeCategoryRoundCard';
function Home() {
    return (
        <div className='homeCon'>
            <HomeBanner />
            <SearchBar />
            <HomeCategoryRoundCard />
        </div>
    )
}

export default Home