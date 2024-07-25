import "./home.css";
import HomeBanner from '../../components/HomeBanner/HomeBanner';
import Navbar from "../../components/Navbar/Navbar";
import HomeMobHeader from "./HomeMobHeader";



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