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
    const [filteredSubCategories, setFilteredSubCategories] = useState([]);
    const [searchSubCategory, setSearchSubCategory] = useState("");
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
            setFilteredSubCategories(result.data);
        } catch (error) {
            console.error('Fetching categories failed', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories(id);
    }, [id]);
       
    // filter search category name from category list
    useEffect(() => {
        const filterCat = allCategoryList.filter(cat => cat.name.toLowerCase().includes(searchSubCategory.toLowerCase()));
        setFilteredSubCategories(filterCat);
    }, [searchSubCategory, allCategoryList]);


    return (
        <>
            <MobileHeader title="SubCategory" />
            <div className='search'>
            <SearchBar searchItem={searchSubCategory} setSearchItem={setSearchSubCategory} />
            </div>
            <div className='category'>
                {loading ? (
                    <div className='spinner-container'>
                        <Spinner animation="border" />
                    </div>
                ) : filteredSubCategories && filteredSubCategories.length > 0 ? (
                    filteredSubCategories.map((category, index) => (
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
