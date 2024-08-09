import "./home.css";
import HomeHeroBanner from './HomeHeroBanner/HomeHeroBanner';
import Navbar from "../../components/Navbar/Navbar";
import HomeMobHeader from "./HomeMobHeader/HomeMobHeader";
import HomeSomeCategory from "./HomeSomeCategory/HomeSomeCategory";
import SearchBar from "../../components/SearchBar/SearchBar";
import SaveCard from "../../components/SaveCard/SaveCard";
import HomeBanner1 from "./HomeBanner1/HomeBanner1";
import HomeBanner2 from "./HomeBanner2/HomeBanner2";



function Home() {


    return (
        <div className='homeCon'>
            <Navbar />
            <HomeMobHeader/>
            <HomeHeroBanner />
            <SearchBar/>
            <HomeSomeCategory />
            <SaveCard name={'Store Name'} details={'Other Detail'} />
            <HomeBanner1 />
            <HomeBanner2 />
        </div>
    )
}

export default Home