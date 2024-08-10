import React from 'react';
import './HomeBanner6.css';
import banner6 from "../../../../components/Assets/Images/banner6.jpeg";
import playBtn from "../../../../components/Assets/Images/banner6PlayBtn.png";

const banners = [
    {
        src: banner6,
        alt: "Banner 1"
    },
    {
        src: banner6,
        alt: "Banner 2"
    },
    {
        src: banner6,
        alt: "Banner 3"
    },
];

const HomeBanner6 = () => {
    return (
        <div className="home-banner6-container">
            <div className='title'>
                <p>Title</p>
                <p className='see-more'>
                    See all {'>'}
                </p>
            </div>
            <div className="home-banner6-inner">
                <div className="home-banner6">
                    {banners.map(banner => (
                        <>
                            <div key={banner.id} className="banner6-item">
                                <img className='banners' src={banner.src} alt={banner.alt} />
                                <img className='banner-play-btn' src={playBtn} alt='play Btn' />
                            </div>
                        </>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomeBanner6;
