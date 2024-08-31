// src/App.js
import React, { useState } from 'react';
import './HomeSomeCategory.css';
import "./mediaQuery.css";
// import { category_data } from '../../../../ftdSubCatData.js';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { MdOutlineDensitySmall } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import CategoryRoundCard from '../../../components/CategoryRoundCard/CategoryRoundCard.jsx';

const HomeSomeCategory = ({ category }) => {
    

    const [showMore, setShowMore] = useState(false);
    const navigate = useNavigate();

    const visibleCategories = showMore ? category.slice(0, 23) : category.slice(0, 15);

    const seeAll = () => {
        navigate('/all-categories');
    };

    return (
        <div className="category-container">
            <div className="category-section">

                {visibleCategories.map((category, index) => (
                    <CategoryRoundCard key={index} category={category}/>
                ))}

                <div className='view-more-container'>
                    <button className="view-more-btn" onClick={() => setShowMore(!showMore)}>
                        {showMore ? <IoIosArrowUp className='arrow-head' /> : <IoIosArrowDown className='arrow-head' />}
                    </button>
                    <div className="category-label cats-view">{showMore ? 'View Less' : 'View More'}</div>
                </div>
                {showMore && (
                    <div className='view-more-container'>
                        <button className="view-more-btn" onClick={seeAll}>
                            <MdOutlineDensitySmall className='arrow-head' />
                        </button>
                        <div className="category-label cats-view-all">See All</div>
                    </div>
                )}
            </div>

        </div>
    );
};

export default HomeSomeCategory;
