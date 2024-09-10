import React, { useRef } from 'react';
import './HomeBanner5.css';
import './mediaQuery.css';
import { config } from '../../../../../config';
import Spinner from 'react-bootstrap/Spinner';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import { FaAngleRight } from "react-icons/fa6";




const HomeBanner5 = ({ banner }) => {
    // title words limit
    // const LimitBannerTitle = (title, wordLimit) => {
    //     const words = title.split(' ');
    //     return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : title;
    // };


    const listRef = useRef(null);

    const handleScroll = (direction) => {
        if (direction === 'left') {
            listRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            listRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };


    return (
        <div className="home-banner5-container">
            <div className='title'>
                <p>{banner.title}</p>
                {/* <p className='see-more'>See more <FaAngleRight/></p> */}
            </div>
            <div className="home-banner5-inner" ref={listRef}>
                <div className="home-banner5">
                    {
                        banner.banners && banner.banners.length > 0 ? (
                            banner.banners.map((image, index) => (
                                <div key={image.id} className="banner5-item" onClick={() => image.link ? window.open(image.link) : null}>
                                    <img src={config.backEndBaseUrl + image.path} alt={image.title || "Banner Image"} />
                                    <div className='banner-title'>{image.title}</div>
                                </div>
                            ))
                        ) : (
                            <div className='Home-banner spinner' key={1}>
                                <Spinner animation="border" />
                            </div>
                        )
                    }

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

export default HomeBanner5;
