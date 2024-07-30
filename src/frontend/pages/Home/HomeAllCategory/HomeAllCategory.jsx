// src/App.js
import React from 'react';
import '../HomeSomeCategory/HomeSomeCategory.css';
import { category_data } from '../../../../ftdSubCatData.js';
import MobileHeader from '../../../components/MobileHeader/MobileHeader.jsx';
import SearchBar from '../../../components/SearchBar/SearchBar.jsx';
import CategoryCard from '../../../components/CategoryCard/CategoryCard.jsx';

const HomeAllCategory = () => {

    return (
        <div className="category-container" style={{marginTop: '45px'}}>
            <MobileHeader title={'Categories'} />
            <SearchBar/>
            <div className="category-section">
                {category_data.map((category, index) => (
                    <CategoryCard key={index} image={category.image} name={category.name} tag={category.tag} />
                ))}
            </div>
        </div>
    );
};

export default HomeAllCategory;
