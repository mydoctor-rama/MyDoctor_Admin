import React from 'react';
import "./HomeHeroBanner.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import { config } from '../../../../../config';
import Spinner from 'react-bootstrap/Spinner';


const HomeHeroBanner = ({ bannerData }) => {
    return (
        <>
            <Carousel infiniteLoop showThumbs={false} showArrows={false} showStatus={false} autoPlay={true}>
                {
                    bannerData && bannerData.length > 0 ? bannerData.map((image, index) => (
                        <div className='Home-banner' key={index} onClick={() => image.link ? window.open(image.link) : null}>
                            <img src={config.backEndBaseUrl + image.path} alt={image.alt || "Banner Image"} />
                        </div>
                    )) : (
                        <div className='Home-banner'>
                            <img src={config.backEndBaseUrl + config.placeHolderImage} alt="Placeholder" className='img' />
                        </div>
                    )
                }
            </Carousel>
        </>
    );
}
export default HomeHeroBanner;
