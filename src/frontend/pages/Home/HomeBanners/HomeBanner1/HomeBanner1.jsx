import React, { useRef } from 'react';
import './HomeBanner1.css';
import './mediaQuery.css';
import HomeBannerOne from "../../../../components/Assets/Images/HomeBanner1.png";

import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';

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

    const listRef = useRef(null);

    const handleScroll = (direction) => {
        if (direction === 'left') {
            listRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            listRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    return (
        <div className="home-banner-container">
            <div className='title'>
                <p>Title</p>
                <p className='see-more'>
                    See all <span>{'>'}</span>
                </p>
            </div>
            <div className="home-banner-inner" ref={listRef}>
                <div className="home-banner" >
                    {banners.map(banner => (
                        <div key={banner.id} className="banner-item">
                            <img src={banner.src} alt={banner.alt} />
                        </div>
                    ))}
                </div>

            </div>
            <div className='navigation-buttons'>
                <button className='button' onClick={() => handleScroll('left')}>
                    <HiArrowNarrowLeft />
                </button>
                <button className='button' onClick={() => handleScroll('right')}>
                    <HiArrowNarrowRight />
                </button>
            </div>
        </div>
    );
}

export default HomeBanner1;
