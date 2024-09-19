import React, { useRef } from 'react'
import './SaveCard.css'
import './mediaQuery.css';
import { sub_category_data } from '../../../ftdSubCatData.js';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import { FaAngleRight } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import image from '../../components/Assets/Images/card2.png';
import { config } from '../../../config';

function SaveCard({ title, name, details, storeData }) {
    const listRefSaved = useRef(null);

    const images = storeData?.images?.banner?.[0] ?? [];

    const handleScrollSaved = (direction) => {
        if (direction === 'left') {
            listRefSaved.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            listRefSaved.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    return (
        <>
            {
                storeData.length > 0 ? (

                    <div className='saved save-history'>
                        <div className='title'>
                            <p className='save-til'>{title} {`(${storeData.length})`} <span className='heart-icon'> <FaHeart /></span></p>
                        </div>

                        <div className='save-list' ref={listRefSaved}>
                            {sub_category_data.map((e) => (
                                <div className='saved-box' key={e.id}>
                                    {
                                        images.length > 0 ? (
                                            images.map((img, index) => (
                                                <div key={index}>
                                                    <img
                                                        src={img && img.path ? config.backEndBaseUrl + img.path : config.backEndBaseUrl + config.placeHolderImage}
                                                        alt="img"
                                                    />
                                                </div>
                                            ))
                                        ) : (
                                            <img src={config.backEndBaseUrl + config.placeHolderImage} alt="placeholder" />
                                        )
                                    }
                                    <div className='details pf-dts'>
                                        <h5 className='name'>{name}</h5>
                                        <p className='details'>{details}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className='navigation-buttons'>
                            <button className='button' onClick={() => handleScrollSaved('left')}>
                                <HiArrowNarrowLeft />
                            </button>
                            <button className='button' onClick={() => handleScrollSaved('right')}>
                                <HiArrowNarrowRight />
                            </button>
                        </div>
                    </div>
                ) : ''
            }
        </>
    )
}

export default SaveCard;
