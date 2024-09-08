import React, { useEffect, useRef, useState } from 'react';
import './Search.css';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import { config } from '../../../config.js';
import search_icon from '../../components/Assets/Images/red_search.png';
import HomeSomeCategory from '../Home/HomeSomeCategory/HomeSomeCategory'
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import { Link, useNavigate } from 'react-router-dom';

const Search = () => {
    let [loading, setLoading] = useState(true);
    let [allCategoryList, setAllCategoryList] = useState([]);
    let [storeList, setStoreList] = useState([]);
    let [productList, setProductList] = useState([]);
    let [searchTerm, setSearchTerm] = useState(''); // State for search term
    const listRefSaved = useRef(null);
    const listRefProducts = useRef(null);

    const [showImage, setShowImage] = useState(false);


    let fetchCategories = async () => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/category/parents?status=1`, {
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

    const fetchStores = async () => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store?status=1`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            if (result.status) {
                let stores = result.data;
                setStoreList(stores);
            } else {
                setStoreList([]);
            }
        } catch (error) {
            console.error('Fetching stores failed', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchProducts = async () => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/product?status=1`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            if (result.status) {
                let product = result.data;
                setProductList(product);
            } else {
                setProductList([]);
            }
        } catch (error) {
            console.error('Fetching product failed', error);
        } finally {
            setLoading(false);
        }
    };
    const handleScrollProducts = (direction) => {
        if (direction === 'left') {
            listRefProducts.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            listRefProducts.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        // fetchCategories();
        fetchStores();
        // fetchProducts();
    }, []);

    // Filter categories based on search term
    // const filteredCategories = allCategoryList.filter(category =>
    //     category.name.toLowerCase().includes(searchTerm.toLowerCase())
    // );
    const filteredStores = storeList.filter(store =>
        store.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    // const filteredProducts = productList.filter(product =>
    //     product.name.toLowerCase().includes(searchTerm.toLowerCase())
    // );


    const handleScrollSaved = (direction) => {
        if (direction === 'left') {
            listRefSaved.current.scrollBy({ left: -300, behavior: 'smooth' });
        } else {
            listRefSaved.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };


    // const toggleImage = () => {
    //     setShowImage(prevShowImage => !prevShowImage);
    // };

    return (
        <>
            <MobileHeader title={"Search"} />
            <div className='search'>
                <div id="myHeader" className='search-bar'>
                    <img src={search_icon} alt="search_icon" />
                    <input
                        type="text"
                        placeholder='Search here..'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} // Update search term on input change
                    />
                </div>
                {/* <div className='saved'>
                    <div className='title cat-title'>
                        <p>Categories ({filteredCategories.length})</p>
                    </div>

                    {

                        filteredCategories.length > 0 ? (
                            <HomeSomeCategory category={filteredCategories} />
                        ) : (
                            ''
                        )
                    }
                </div>
                <hr /> */}

                <div className='saved save-history stores'>
                    <div className='title'>
                        <p>Stores ({filteredStores.length})</p>
                    </div>
                    <div className='save-list' ref={listRefSaved}>
                        {filteredStores.map((store, index) => (
                            <div className='saved-box' key={index}>
                                <img src={store.images.logo == null ? config.backEndBaseUrl + config.placeHolderImage : config.backEndBaseUrl + store.images.logo[0].path} alt='' />
                                <div className='details pf-dts'>
                                    <h5>{store.name}</h5>
                                    {/* <p  dangerouslySetInnerHTML={{ __html: store.short_desc }}></p> */}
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

                {/* <hr />
                <div className='saved save-history products'>
                    <div className='title'>
                        <p>Products ({filteredProducts.length})</p>
                    </div>
                    <div className='save-list' ref={listRefSaved}>
                        {filteredProducts.map((store, index) => (
                            <div className='saved-box' key={index}>
                                <img src={store.images.logo == null ? config.backEndBaseUrl + config.placeHolderImage : config.backEndBaseUrl + store.images.logo[0].path} alt='' />
                                <div className='details pf-dts'>
                                    <h5>{store.name}</h5>
                                    <p>{''}</p>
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
                </div> */}
            </div>
        </>
    );
};

export default Search;