import "./home.css";
import HomeBanner from './HomeBanner/HomeBanner';
import Navbar from "../../components/Navbar/Navbar";
import HomeMobHeader from "./HomeMobHeader/HomeMobHeader";
import HomeCategory from "./HomeCategory/HomeCategory";
import SearchBar from "../../components/SearchBar/SearchBar";



function Home() {



    return (
        <div className='homeCon'>
            <Navbar />
            <HomeMobHeader/>
            <HomeBanner />
            <SearchBar/>
            <HomeCategory />
        </div>
    )
}

export default Home