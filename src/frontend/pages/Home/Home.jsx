import "./home.css";
import HomeBanner from './HomeBanner/HomeBanner';
import Navbar from "../../components/Navbar/Navbar";
import HomeMobHeader from "./HomeMobHeader/HomeMobHeader";



function Home() {



    return (
        <div className='homeCon'>
            <Navbar />
            <HomeMobHeader/>
            <HomeBanner />
            



        </div>
    )
}

export default Home