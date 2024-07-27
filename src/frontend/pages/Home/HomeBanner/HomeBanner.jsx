import React from 'react';
import "./HomeBanner.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';


const images = [
    {
        src: "https://s3-alpha-sig.figma.com/img/5494/7011/1926b41e18fe9bd199633c5933040e4b?Expires=1722816000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=CajxxzvJ~6SvGW7Z~Tm4LzzPDDqEwrkLqWncyoKPedvuCTKFSTejCiIyExBTda5iQmYp40Bz~CeEmTWYQcK0yucUyRSCqjG8OYHN1~zHtCM-V3R2QUheu6XGWb6nNMxBTfW3ygLknedBVsEm0~eoRMOEp1GMJpy9zTnxEmtC1WoXhWCl-9b5vL0PfdcEzt0VNO45yWoqlsvktnx5TfZtSnsf-rKBAFqDO7ZwaJ4Kco9M-Cs8gUpPKJ8bBDtnpPAd7HgRTx-AkTFjEUUe~WhaQIt~5VvKV0SKCpCCVj8AfhGm8HV29nYajBFb~gTzmsltVq0OGzglJZV3E20FAKNDbw__",
        alt: "Slide 1"
    },
    {
        src: "https://s3-alpha-sig.figma.com/img/5494/7011/1926b41e18fe9bd199633c5933040e4b?Expires=1722816000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=CajxxzvJ~6SvGW7Z~Tm4LzzPDDqEwrkLqWncyoKPedvuCTKFSTejCiIyExBTda5iQmYp40Bz~CeEmTWYQcK0yucUyRSCqjG8OYHN1~zHtCM-V3R2QUheu6XGWb6nNMxBTfW3ygLknedBVsEm0~eoRMOEp1GMJpy9zTnxEmtC1WoXhWCl-9b5vL0PfdcEzt0VNO45yWoqlsvktnx5TfZtSnsf-rKBAFqDO7ZwaJ4Kco9M-Cs8gUpPKJ8bBDtnpPAd7HgRTx-AkTFjEUUe~WhaQIt~5VvKV0SKCpCCVj8AfhGm8HV29nYajBFb~gTzmsltVq0OGzglJZV3E20FAKNDbw__",
        alt: "Slide 2"
    },
    {
        src: "https://s3-alpha-sig.figma.com/img/5494/7011/1926b41e18fe9bd199633c5933040e4b?Expires=1722816000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=CajxxzvJ~6SvGW7Z~Tm4LzzPDDqEwrkLqWncyoKPedvuCTKFSTejCiIyExBTda5iQmYp40Bz~CeEmTWYQcK0yucUyRSCqjG8OYHN1~zHtCM-V3R2QUheu6XGWb6nNMxBTfW3ygLknedBVsEm0~eoRMOEp1GMJpy9zTnxEmtC1WoXhWCl-9b5vL0PfdcEzt0VNO45yWoqlsvktnx5TfZtSnsf-rKBAFqDO7ZwaJ4Kco9M-Cs8gUpPKJ8bBDtnpPAd7HgRTx-AkTFjEUUe~WhaQIt~5VvKV0SKCpCCVj8AfhGm8HV29nYajBFb~gTzmsltVq0OGzglJZV3E20FAKNDbw__",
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