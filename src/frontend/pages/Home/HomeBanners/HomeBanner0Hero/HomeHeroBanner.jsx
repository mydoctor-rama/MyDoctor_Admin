import React from 'react';
import "./HomeHeroBanner.css";
import "./mediaQuery.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';

import Home_banner from "../../../../components/Assets/Images/Home_banner.png";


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

const HomeHeroBanner = () => {
    return (
        <>
            <Carousel infiniteLoop showThumbs={false} showArrows={false} showStatus={false}>
                {images.map((image, index) => (
                    <div className='Home-banner' key={index}>
                        <img src={image.src} alt={image.alt} />
                    </div>
                ))}
            </Carousel>
        </>
    );
}

export default HomeHeroBanner;