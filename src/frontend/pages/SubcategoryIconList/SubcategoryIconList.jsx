import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import SubCatIconCard from './SubCatIconCard/SubCatIconCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import Spinner from 'react-bootstrap/Spinner';
import { config } from '../../../config';
import './SubcategoryIconList.css';
import './mediaQuery.css';

const SubcategoryIconList = () => {
    let [allCategoryList, setAllCategoryList] = useState([]);
    let [loading, setLoading] = useState(true);
    let { id } = useParams();

    const fetchCategories = async (uid) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/category/sub-category/${uid}?status=1`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setAllCategoryList(result.data);
        } catch (error) {
            console.error('Fetching categories failed', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories(id);
    }, [id]);

    return (
        <>
            <MobileHeader title="SubCategory" />
            <div className='search'>
                <SearchBar />
            </div>
            <div className='category'>
                {loading ? (
                    <div className='spinner-container'>
                        <Spinner animation="border" />
                    </div>
                ) : allCategoryList && allCategoryList.length > 0 ? (
                    allCategoryList.map((category, index) => (
                        <SubCatIconCard category={category} key={index} />
                    ))
                ) : (
                    <p className='no-subcategories'>No Sub categories found.</p>
                )}
            </div>
        </>
    );
}

export default SubcategoryIconList;
