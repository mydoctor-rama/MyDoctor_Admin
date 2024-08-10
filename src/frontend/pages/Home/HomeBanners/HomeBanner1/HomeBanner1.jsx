import React from 'react';
import './HomeBanner1.css';
import HomeBannerOne from "../../../../components/Assets/Images/HomeBanner1.png";

const banners = [
    {
        src: HomeBannerOne,
        alt: "Banner 1"
    },
    {
        src: HomeBannerOne,
        alt: "Banner 2"
    },
    {
        src: HomeBannerOne,
        alt: "Banner 3"
    },
    {
        src: HomeBannerOne,
        alt: "Banner 3"
    },
    {
        src: HomeBannerOne,
        alt: "Banner 3"
    },
];

const HomeBanner1 = () => {
    return (
        <div className="home-banner-container">
            <div className='title'>
                <p>Title</p>
                <p className='see-more'>
                    See all {'>'}
                </p>
            </div>
            <div className="home-banner-inner">
                <div className="home-banner">
                    {banners.map(banner => (
                        <div key={banner.id} className="banner-item">
                            <img src={banner.src} alt={banner.alt} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomeBanner1;
