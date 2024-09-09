import React, { useRef } from 'react';
import './HomeBanner4.css';
import './mediaQuery.css';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import { FaAngleRight } from "react-icons/fa6";
import { config } from '../../../../../config';
import Spinner from 'react-bootstrap/Spinner';



const HomeBanner4 = ({banner}) => {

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
                <p>{banner.title}</p>
                {/* <p className='see-more'>See more <FaAngleRight/></p> */}
            </div>
            <div className="home-banner4-inner" ref={listRef}>
                <div className="home-banner4">
                    {
                        banner.banners && banner.banners.length > 0 ? (
                            banner.banners.map((image, index) => (
                                <div key={image.id} className="banner4-item" onClick={() => image.link ? window.open(image.link) : null}>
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

export default HomeBanner4;
