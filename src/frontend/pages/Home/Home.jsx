import "./home.css";
import HomeBanner from './HomeBanner/HomeBanner';
import Navbar from "../../components/Navbar/Navbar";
import HomeMobHeader from "./HomeMobHeader/HomeMobHeader";
import HomeSomeCategory from "./HomeSomeCategory/HomeSomeCategory";
import SearchBar from "../../components/SearchBar/SearchBar";



function Home() {



    return (
        <div className='homeCon'>
            <Navbar />
            <HomeMobHeader/>
            <HomeBanner />
            <SearchBar/>
            <HomeSomeCategory />
        </div>
    )
}

export default Home