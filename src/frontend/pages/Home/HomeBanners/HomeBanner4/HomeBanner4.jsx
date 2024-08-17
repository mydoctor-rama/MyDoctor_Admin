import React, { useRef } from 'react';
import './HomeBanner4.css';
import './mediaQuery.css';

import HomeBannerOne from "../../../../components/Assets/Images/HomeBanner2.png";
import HomeBannerTwo from "../../../../components/Assets/Images/HomeBanner2_2.png";
import HomeBannerThree from "../../../../components/Assets/Images/HomeBanner2_3.png";
import HomeBannerFour from "../../../../components/Assets/Images/HomeBanner2_4.png";

import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';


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

const HomeBanner4 = () => {
    
    const listRef = useRef(null);

    const handleScroll = (direction) => {
        if (direction === 'left') {
            listRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            listRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    return (
        <div className="home-banner4-container">
            <div className='title'>
                <p>Title</p>
                <p className='see-more'>
                    See all <span>{'>'}</span>
                </p>
            </div>
            <div className="home-banner4-inner" ref={listRef}>
                <div className="home-banner4">
                    {banners.map(banner => (
                        <div key={banner.id} className="banner4-item">
                            <img src={banner.src} alt={banner.alt} />
                            <div className='banner-title'>{banner.title}</div>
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

export default HomeBanner4;
