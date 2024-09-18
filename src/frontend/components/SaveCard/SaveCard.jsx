import React, { useEffect, useRef, useState } from 'react'
import './SaveCard.css'
import './mediaQuery.css';
import { sub_category_data } from '../../../ftdSubCatData.js';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import { FaAngleRight } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import image from '../../components/Assets/Images/card2.png';



function SaveCard({title, name, details }) {
    const listRefSaved = useRef(null);

    // const [showLeftBlurrySaved, setShowLeftBlurrySaved] = useState(false);
    // const [showRightBlurrySaved, setShowRightBlurrySaved] = useState(true);

    // slider's bottom nav buttons and side blurry effect for desktop
    // useEffect(() => {
    //     const handleScroll = (ref, setShowLeftBlurry, setShowRightBlurry) => {
    //         if (ref.current) {
    //             const { scrollLeft, scrollWidth, clientWidth } = ref.current;
    //             setShowLeftBlurry(scrollLeft > 0);
    //             setShowRightBlurry(scrollLeft + clientWidth < scrollWidth);
    //         }
    //     };

    //     const handleScrollSaved = () => handleScroll(listRefSaved, setShowLeftBlurrySaved, setShowRightBlurrySaved);

    //     const savedRefCurrent = listRefSaved.current;
    //     if (savedRefCurrent) {
    //         savedRefCurrent.addEventListener('scroll', handleScrollSaved);
    //     }

    //     handleScrollSaved();

    //     return () => {
    //         if (savedRefCurrent) {
    //             savedRefCurrent.removeEventListener('scroll', handleScrollSaved);
    //         }
    //     };
    // }, []);

    const handleScrollSaved = (direction) => {
        if (direction === 'left') {
            listRefSaved.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            listRefSaved.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };


    return (
        <>
            <div className='saved save-history'>
                <div className='title'>
                    <p>{title} (6) <span className='heart-icon'> <FaHeart /></span></p> 
                    {/* <p className='see-more'>See more <FaAngleRight /></p> */}
                </div>
                <div className='save-list' ref={listRefSaved}>
                    {/* {showLeftBlurrySaved && <span className='left-side-blurry'></span>}
                    {showRightBlurrySaved && <span className='right-side-blurry'></span>} */}
                    {sub_category_data.map((e) => (
                        <div className='saved-box' key={e.id}>
                            <img src={image} alt='' />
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

        </>
    )
}

export default SaveCard