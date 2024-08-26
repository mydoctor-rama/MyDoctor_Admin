import "./home.css";
import { config } from "../../../config";
import Navbar from "../../components/Navbar/Navbar";
import HomeMobHeader from "./HomeMobHeader/HomeMobHeader";

import HomeBannerHero from './HomeBanners/HomeBannerHero/HomeHeroBanner';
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
import { useEffect, useState } from "react";
import Spinner from 'react-bootstrap/Spinner';




function Home() {
    let [allBannerList, setAllBannerList] = useState([])
    let [allCategoryList, setAllCategoryList] = useState([])
    let [heroBannerList, setHeroBannerList] = useState([])

    const fetchBanners = async () => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/banner?status=1`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            if (result.status) {
                let banners = result.data
                console.log(banners)
                setAllBannerList(banners)
                setHeroBannerList(banners.find(item => item.type === 'main banner')?.banners || [])
                // console.log(heroBannerList)
            }
        } catch (error) {
            console.error('Fetching banners failed', error);
        }
    }


    const fetchCategories = async () => {


        try {
            const response = await fetch(`${config.backEndBaseUrl}api/category/parents?status=1`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            let categoryList = result.data;
            setAllCategoryList(categoryList)
            // console.log(categoryList)


        } catch (error) {
            console.error('Fetching categories failed', error);
        }

    }

    useEffect(() => {
        fetchBanners();
        fetchCategories();
    }, [])




    return (
        <div className='homeCon'>
            <Navbar />
            <HomeMobHeader />
            <HomeBannerHero bannerData={heroBannerList} />
            <SearchBar />
            <HomeSomeCategory category={allCategoryList} />
            <SaveCard name={'Store Name'} details={'Other Detail'} />

            {
                allBannerList && allBannerList.length > 0 ? allBannerList.map((banner, index) => {
                    if (banner.type === 'slider') {
                        return <HomeBanner1 banner={banner} key={index} />;
                    }
                    if (banner.type === 'card') {
                        return <HomeBanner2 banner={banner} key={index} />;
                    }
                    if (banner.type === 'cover') {
                        return <HomeBanner3Rectangle banner={banner} key={index} />;
                    }
                    if (banner.type === 'card (small)') {
                        if (banner.text_position == 'bottom') {
                            return <HomeBanner4 banner={banner} key={index} />;
                        }
                        return <HomeBanner5 banner={banner} key={index} />;

                    }
                    if (banner.type === 'carousel') {
                        return <HomeBanner7 banner={banner} key={index} />;
                    }

                    return null;
                }) : <div className="spinnerCon"><Spinner animation="border" /></div>
            }

            {/*<HomeBanner1 />  
            <HomeBanner2 />
            <HomeBanner3Rectangle />
            <HomeBanner4 />
            <HomeBanner5 />
            <HomeBanner6 />
            <HomeBanner7 /> */}


        </div>
    )
}

export default Home