import React, { useRef } from 'react';
import './HomeBanner1.css';
import './mediaQuery.css';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import { config } from '../../../../../config';
import Spinner from 'react-bootstrap/Spinner';



const HomeBanner1 = ({ banner }) => {

    // console.log(banner)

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
                <p>{banner.title || 'Banner'}</p>
                <p className='see-more'>See all <span>{'>'}</span>
                </p>
            </div>
            <div className="home-banner-inner" ref={listRef}>
                <div className="home-banner" >
                    {
                        banner.banners && banner.banners.length > 0 ? (
                            banner.banners.map((image, index) => (
                                <div key={image.id} className="banner-item" onClick={() => image.link ? window.open(image.link) : null}>
                                    <img src={config.backEndBaseUrl + image.path} alt={image.title || "Banner Image"} />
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

export default HomeBanner1;
