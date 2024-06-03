import React from 'react';
import "./HomeBanner.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';


const images = [
    {
        src: "https://s3-alpha-sig.figma.com/img/5494/7011/1926b41e18fe9bd199633c5933040e4b?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=j0Ih8BnBtQkdhCL4cNDdRWO-rK4iXnqhcb6T2MLCqTN80t0xA7IizKkGuVNZlCHHBEZvFPtGhclDipOY5tCY72bC8gc1b1lUeV6yL2hBGoy-rkTz7pYh00lyfUlG20IFigq7-98h8hlZ0AvMiC5uI~7GjjMlTxfCOoTJGNJjEtaEVubjxLyH8mJfN35zhAvLD8MPiaMMjgny08sdljwj4lWxfpxKPf0lyN6Q8y5CzPa~n-vWOQQVeA7qmUsyNVMqz9ydm6O6nz7JYMkfX2aYej7QHiCdZ5DVcQF4g9MUWzvoudJmaSfaYgXkB1XVEMigj-EEFathTkE9oro1P8mnrA__",
        alt: "Slide 1"
    },
    {
        src: "https://s3-alpha-sig.figma.com/img/5494/7011/1926b41e18fe9bd199633c5933040e4b?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=j0Ih8BnBtQkdhCL4cNDdRWO-rK4iXnqhcb6T2MLCqTN80t0xA7IizKkGuVNZlCHHBEZvFPtGhclDipOY5tCY72bC8gc1b1lUeV6yL2hBGoy-rkTz7pYh00lyfUlG20IFigq7-98h8hlZ0AvMiC5uI~7GjjMlTxfCOoTJGNJjEtaEVubjxLyH8mJfN35zhAvLD8MPiaMMjgny08sdljwj4lWxfpxKPf0lyN6Q8y5CzPa~n-vWOQQVeA7qmUsyNVMqz9ydm6O6nz7JYMkfX2aYej7QHiCdZ5DVcQF4g9MUWzvoudJmaSfaYgXkB1XVEMigj-EEFathTkE9oro1P8mnrA__",
        alt: "Slide 2"
    },
    {
        src: "https://s3-alpha-sig.figma.com/img/5494/7011/1926b41e18fe9bd199633c5933040e4b?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=j0Ih8BnBtQkdhCL4cNDdRWO-rK4iXnqhcb6T2MLCqTN80t0xA7IizKkGuVNZlCHHBEZvFPtGhclDipOY5tCY72bC8gc1b1lUeV6yL2hBGoy-rkTz7pYh00lyfUlG20IFigq7-98h8hlZ0AvMiC5uI~7GjjMlTxfCOoTJGNJjEtaEVubjxLyH8mJfN35zhAvLD8MPiaMMjgny08sdljwj4lWxfpxKPf0lyN6Q8y5CzPa~n-vWOQQVeA7qmUsyNVMqz9ydm6O6nz7JYMkfX2aYej7QHiCdZ5DVcQF4g9MUWzvoudJmaSfaYgXkB1XVEMigj-EEFathTkE9oro1P8mnrA__",
        alt: "Slide 3"
    }
];

const HomeBanner = () => {
    return (
        <>
            <Carousel infiniteLoop showThumbs={false} showArrows={false} showStatus={false}>
                {images.map((image, index) => (
                    <div key={index}>
                        <img src={image.src} alt={image.alt} />
                    </div>
                ))}
            </Carousel>
        </>
    );
}

export default HomeBanner;