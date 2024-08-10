import "./home.css";

import Navbar from "../../components/Navbar/Navbar";
import HomeMobHeader from "./HomeMobHeader/HomeMobHeader";

import HomeBanner0Hero from './HomeBanners/HomeBanner0Hero/HomeHeroBanner';
import SearchBar from "../../components/SearchBar/SearchBar";
import HomeSomeCategory from "./HomeSomeCategory/HomeSomeCategory";
import SaveCard from "../../components/SaveCard/SaveCard";

import HomeBanner1 from "./HomeBanners/HomeBanner1/HomeBanner1";
import HomeBanner2 from "./HomeBanners/HomeBanner2/HomeBanner2";
import HomeBanner3Rectangle from "./HomeBanners/HomeBanner3Rectangle/HomeBanner3Rectangle";
import HomeBanner4 from "./HomeBanners/HomeBanner4/HomeBanner4";
import HomeBanner5 from "./HomeBanners/HomeBanner5/HomeBanner5";
import HomeBanner6 from "./HomeBanners/HomeBanner6/HomeBanner6";
import HomeBanner7 from "./HomeBanners/HomeBanner7/HomeBanner7";




function Home() {
    return (
        <div className='homeCon'>
            <Navbar />
            <HomeMobHeader/>
            <HomeBanner0Hero />
            <SearchBar/>
            <HomeSomeCategory />
            <SaveCard name={'Store Name'} details={'Other Detail'} />
            <HomeBanner1 />
            <HomeBanner2 />
            <HomeBanner3Rectangle />
            <HomeBanner4 />
            <HomeBanner5 />
            <HomeBanner6 />
            <HomeBanner7 />
        </div>
    )
}

export default Home