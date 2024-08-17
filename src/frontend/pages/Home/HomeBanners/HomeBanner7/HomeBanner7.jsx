import React from 'react';
import "./HomeBanner7.css";
import "./mediaQuery.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';

import Home_banner from "../../../../components/Assets/Images/banner7.jpeg";


const images = [
    {
        src: Home_banner,
        alt: "Slide 1"
    },
    {
        src: Home_banner,
        alt: "Slide 2"
    },
    {
        src: Home_banner,
        alt: "Slide 3"
    }
];

const HomeBanner7 = () => {
    return (
        <div className="home-banner7-container">
            <div className='title'>
                <p>Title</p>
            </div>
            <div className="home-banner7-inner">
                <Carousel infiniteLoop showThumbs={false} showArrows={false} showStatus={false}>
                    {images.map((image, index) => (
                        <div className='Home-banner7' key={index}>
                            <img src={image.src} alt={image.alt} />
                        </div>
                    ))}
                </Carousel>
            </div>
        </div>
    );
}

export default HomeBanner7;