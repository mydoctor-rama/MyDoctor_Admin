import React from 'react';
import "./HomeBanner7.css";
import "./mediaQuery.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import { config } from '../../../../../config';
import Spinner from 'react-bootstrap/Spinner';





const HomeBanner7 = ({ banner }) => {
    return (
        <div className="home-banner7-container">
            <div className='title'>
                <p>{banner.title}</p>
            </div>
            <div className="home-banner7-inner">
                <Carousel infiniteLoop showThumbs={false} showArrows={false} showStatus={false} autoPlay={true}>
                    {
                        banner && banner.banners.length > 0 ? banner.banners.map((image, index) => (
                            <div className='Home-banner7' key={index} onClick={() => image.link ? window.open(image.link) : null}>
                                <img src={config.backEndBaseUrl + image.path} alt={image.alt || "Banner Image"} />
                            </div>
                        )) : (
                            <div className='Home-banner spinner' key={1}>
                                <Spinner animation="border" />
                            </div>
                        )
                    }
                </Carousel>
            </div>
        </div>
    );
}

export default HomeBanner7;