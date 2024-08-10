import React from 'react';
import './HomeBanner2.css';
import HomeBannerOne from "../../../../components/Assets/Images/HomeBanner2.png";
import HomeBannerTwo from "../../../../components/Assets/Images/HomeBanner2_2.png";
import HomeBannerThree from "../../../../components/Assets/Images/HomeBanner2_3.png";
import HomeBannerFour from "../../../../components/Assets/Images/HomeBanner2_4.png";

const banners = [
    {
        src: HomeBannerOne,
        alt: "Banner 1",
        title: "Bridal Wear"
    },
    {
        src: HomeBannerTwo,
        alt: "Banner 2",
        title: "Wedding Jewellery"
    },
    {
        src: HomeBannerThree,
        alt: "Banner 3",
        title: "Bridal Makeup"
    },
    {
        src: HomeBannerFour,
        alt: "Banner 3",
        title: "Bridal Mehendi"
    },
    {
        src: HomeBannerOne,
        alt: "Banner 1",
        title: "Bridal Wear"
    },
];

const HomeBanner2 = () => {
    return (
        <div className="home-banner2-container">
            <div className='title'>
                <p>Title</p>
                <p className='see-more'>
                    See all {'>'}
                </p>
            </div>
            <div className="home-banner2-inner">
                <div className="home-banner2">
                    {banners.map(banner => (
                        <div key={banner.id} className="banner2-item">
                            <img src={banner.src} alt={banner.alt} />
                            <div className='banner-title'>{banner.title}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomeBanner2;
