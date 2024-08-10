import React from 'react';
import './HomeBanner5.css';
import HomeBannerOne from "../../../../components/Assets/Images/Banner5_1.jpeg";
import HomeBannerTwo from "../../../../components/Assets/Images/Banner5_2.jpeg";
import HomeBannerThree from "../../../../components/Assets/Images/Banner5_3.jpeg";
import HomeBannerFour from "../../../../components/Assets/Images/Banner5_4.jpeg";

const banners = [
    {
        src: HomeBannerOne,
        alt: "Banner 1",
        title: "Ac service and repair"
    },
    {
        src: HomeBannerTwo,
        alt: "Banner 2",
        title: "Pest control"
    },
    {
        src: HomeBannerThree,
        alt: "Banner 3",
        title: "Packages & Services"
    },
    {
        src: HomeBannerFour,
        alt: "Banner 3",
        title: "Deep Cleaning"
    },
    {
        src: HomeBannerOne,
        alt: "Banner 1",
        title: "Engineering"
    },
    {
        src: HomeBannerThree,
        alt: "Banner 3",
        title: "Services"
    },
];

const LimitBannerTitle = (title, wordLimit) => {
    const words = title.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : title;
};

const HomeBanner5 = () => {
    return (
        <div className="home-banner5-container">
            <div className='title'>
                <p>Title</p>
                <p className='see-more'>
                    See all {'>'}
                </p>
            </div>
            <div className="home-banner5-inner">
                <div className="home-banner5">
                    {banners.map(banner => (
                        <div key={banner.id} className="banner5-item">
                            <img src={banner.src} alt={banner.alt} />
                            <div className='banner-title'>{LimitBannerTitle(banner.title, 5)}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomeBanner5;
