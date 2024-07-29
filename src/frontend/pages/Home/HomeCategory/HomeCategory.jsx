// src/App.js
import React, { useState } from 'react';
import './HomeCategory.css';
import { category_data } from '../../../../ftdSubCatData.js';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const HomeCategory = () => {
    const [showMore, setShowMore] = useState(false);

    const visibleCategories = showMore ? category_data : category_data.slice(0, 15);


    // Categories component
    const Categories = ({ image, name, tag }) => {
        return (
            <div className="category">
                <div className="img-wrapper">
                    {tag && <span className='tag-text'>{tag}</span>}
                    <img src={image} alt={image} className="category-icon" />
                </div>
                <span className="category-label">{name}</span>
            </div>
        );
    };
    // _______

    return (
        <div className="category-container">
            <div className="category-section">

                {visibleCategories.map((category, index) => (
                    <Categories key={index} image={category.image} name={category.name} tag={category.tag} />
                ))}

                <div className='view-more-container'>
                    <button className="view-more-btn" onClick={() => setShowMore(!showMore)}>
                        {showMore ? <IoIosArrowUp className='arrow-head' /> : <IoIosArrowDown className='arrow-head' />}
                    </button>
                    <div className="category-label">{showMore ? 'View Less' : 'View More'}</div>
                </div>
                
            </div>
        </div>
    );
};

export default HomeCategory;
