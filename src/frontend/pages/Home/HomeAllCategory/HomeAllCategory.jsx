// src/App.js
import React from 'react';
import '../HomeSomeCategory/HomeSomeCategory.css';
import { category_data } from '../../../../ftdSubCatData.js';
import MobileHeader from '../../../components/MobileHeader/MobileHeader.jsx';
import SearchBar from '../../../components/SearchBar/SearchBar.jsx';
import CategoryRoundCard from '../../../components/CategoryRoundCard/CategoryRoundCard.jsx';

const HomeAllCategory = () => {

    return (
        <div className="category-container" style={{marginTop: '45px'}}>
            <MobileHeader title={'Categories'} />
            <SearchBar/>
            <div className="category-section">
                {category_data.map((category, index) => (
                    <CategoryRoundCard key={index} image={category.image} name={category.name} tag={category.tag} />
                ))}
            </div>
        </div>
    );
};

export default HomeAllCategory;
