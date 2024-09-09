import React, { useRef } from 'react';
import './HomeBanner1.css';
import './mediaQuery.css';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import { config } from '../../../../../config';
import { FaAngleRight } from "react-icons/fa6";
import Spinner from 'react-bootstrap/Spinner';

const HomeBanner1 = ({ banner }) => {
    const listRef = useRef(null);

    const handleScroll = (direction) => {
        if (direction === 'left') {
            listRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            listRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    const getYoutubeEmbedUrl = (youtubeLink) => {
        const videoId = youtubeLink.split('v=')[1];
        return `https://www.youtube.com/embed/${videoId}`;
    };

    return (
        <div className="home-banner-container">
            <div className='title'>
                <p>{banner.title || 'Banner'}</p>
                {/* <p className='see-more'>See more <FaAngleRight/></p> */}
            </div>
            <div className="home-banner-inner" ref={listRef}>
                <div className="home-banner">
                    {
                        banner.banners && banner.banners.length > 0 ? (
                            banner.banners.map((image) => (
                                <div key={image.id} className="banner-item">
                                    {
                                        image.youtube_link ? (
                                            <iframe
                                                width="100%"
                                                height="150"
                                                src={getYoutubeEmbedUrl(image.youtube_link)}
                                                title={image.title || "YouTube Video"}
                                                frameBorder="0"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            ></iframe>
                                        ) : (
                                            <img
                                                src={config.backEndBaseUrl + image.path}
                                                alt={image.title || "Banner Image"}
                                            />
                                        )
                                    }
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
};

export default HomeBanner1;
