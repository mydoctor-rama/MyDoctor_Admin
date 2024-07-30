import "./home.css";
import HomeBanner from './HomeBanner/HomeBanner';
import Navbar from "../../components/Navbar/Navbar";
import HomeMobHeader from "./HomeMobHeader/HomeMobHeader";
import HomeSomeCategory from "./HomeSomeCategory/HomeSomeCategory";
import SearchBar from "../../components/SearchBar/SearchBar";
import SaveCard from "../../components/SaveCard/SaveCard";



function Home() {



    return (
        <div className='homeCon'>
            <Navbar />
            <HomeMobHeader/>
            <HomeBanner />
            <SearchBar/>
            <HomeSomeCategory />
            <SaveCard name={'Store Name'} details={'Other Detail'}/>
        </div>
    )
}

export default Home