import React, { useState, useEffect } from 'react';
import './ProductService.css';
import './MediaQuery.css';
import { FaArrowLeft, FaEye, FaStar } from 'react-icons/fa6';
import { IoSearch } from 'react-icons/io5';
import { CiShare2 } from 'react-icons/ci';
import image from '../../components/Assets/Images/Vector.png';
import { RxCross1 } from 'react-icons/rx';
import ProductCard from './ProductCard/ProductCard.jsx';
import { sub_category_data } from '../../../ftdSubCatData.js'
import image1 from '../../components/Assets/Images/card1.png';
import { useNavigate, useParams } from 'react-router-dom';
import { config } from '../../../config.js';
import Spinner from 'react-bootstrap/Spinner';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import Comments from '../../components/Comments/Comments.jsx';
import SearchBar from "../../components/SearchBar/SearchBar";


const ProductService = () => {

    let { id } = useParams()
    let [products, setProducts] = useState(null)
    const [loadingStores, setLoadingStores] = useState(true);
    const [error, setError] = useState(null);
    const [storeList, setStoreList] = useState()
    const [showComments, setShowComments] = useState(false)
    const [commentList, setCommentList] = useState([])
    const [avgRating, setAvgRating] = useState(0)
    const [commentCount, setCommentCount] = useState(0)
    const [isSearchBarEnable, setIsSearchBarEnable] = useState(false);
    const [searchStore, setSearchStore] = useState("");
    const [filterProductList, setFilterProductList] = useState([]);


    const handleToggleComments = () => {
        setShowComments(prevState => !prevState);
    };

    // top search bar handle
    const handleSearchBar = () => {
        setIsSearchBarEnable(!isSearchBarEnable);
    };

    // Product search 
    useEffect(() => {
        if (searchStore) {
            let filterProduct = products?.filter(product =>
                product.name.toLowerCase().includes(searchStore.toLowerCase())
            );
            setFilterProductList(filterProduct);
        } else {
            setFilterProductList(products);
        };
    }, [products, searchStore]);
    // end
    
    const getStoresComments = async (id) => {

        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store/comments/${id}?status=1`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            let commentList = result.data
            const totalRatings = commentList.reduce((sum, comment) => sum + comment.rating, 0);
            const averageRating = (totalRatings / commentList.length).toFixed(1);
            setCommentCount(commentList.length)
            setAvgRating(averageRating)
            setCommentList(commentList)
        } catch (error) {
            console.error('Fetching banners failed', error);
        }
    };

    useEffect(() => {
        getStoresComments(id)
    }, [id])


    const fetchStore = async (uid) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store/${uid}`, {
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
                let store = result.data;
                setStoreList(store)
                setProducts(store.products)
            } else {
                setProducts([]);
            }
        } catch (error) {
            console.error('Fetching stores failed', error);
            setError('Failed to load stores. Please try again later.');
        } finally {
            setLoadingStores(false);
        }
    };

    useEffect(() => {
        fetchStore(id);
    }, [id]);

    const navigate = useNavigate();
    const goBack = () => {
        navigate(-1);
    };

    if (loadingStores) {
        return (
            <>
                <MobileHeader title={"Store"} />
                <div className='loading-container'>
                    <Spinner animation="border" />
                </div>;
            </>
        )
    }

    return (
        <>
            <div className='product-service'>
                <div className="product-header">
                    <FaArrowLeft onClick={goBack} className='icons' />
                    <div className="title">
                        <h3>Product/Service ({products ? products.length : 0})</h3>
                        <p> <FaEye /> 40,000 views </p>
                    </div>
                    <div className="action">
                        <IoSearch className='icons' onClick={handleSearchBar} />
                        <CiShare2 className='icons' />
                    </div>
                </div>

                <div className="body-product-service">
                    {
                        isSearchBarEnable && (
                            <span className="search-ba">
                                <SearchBar searchItem={searchStore} setSearchItem={setSearchStore} />
                            </span>
                        )
                    }
                    {/* <div className="notification-admin">
                        <p>Any text from Admin</p>
                        <RxCross1 className='cross-icon' />
                    </div> */}
                    <div className="store-title">
                        <img src={image} alt="" />
                        <h3>{storeList.name}</h3>
                    </div>
                    <div className="product-types-btn">
                        <button className='btn-on'>All</button>
                        <button className='btn-off'>Food1</button>
                        <button className='btn-off'>Food2</button>
                    </div>
                </div>
                <div className="product-service-lists">
                    {
                        filterProductList && filterProductList.length > 0 ? filterProductList.map((item, index) => (
                            <ProductCard product={item} key={index} />
                        )) : <p>No product found!</p>
                    }
                    {/* After Five Store, review card will show */}
                    <div className="review" onClick={() => setShowComments(!showComments)}>
                        <div className="text">Your feedback Matters. Please rate Store Name</div>
                        <div className="stars" >
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                        </div>
                        <div className="store-rating">
                            <span className="rating-score">{avgRating} <FaStar /></span>
                            <span className="rating-comments">{commentCount} 6 People Comments ▼</span>
                        </div>
                    </div>
                </div>


                {/*modify product-service-lists for desktop screen layout*/}
                <div className="product-service-lists-desktop-screen">
                    <div className="cards-container">
                        {
                            filterProductList && filterProductList.length > 0 ? filterProductList.map((item, index) => (
                                <ProductCard product={item} key={index} />
                            )) : <p>No product found!</p>
                        }
                    </div>
                    <div className="review" style={{ position: 'sticky' }} key={4} onClick={() => setShowComments(!showComments)}>
                        <div className="text">Your Feedback Matters</div>
                        <div className="stars">
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                        </div>
                        <div className="store-rating">
                            <span className="rating-score">{avgRating} <FaStar /></span>
                            <span className="rating-comments">{commentCount} reviews</span>
                        </div>
                    </div>

                </div>
            </div>
            <Comments rating={avgRating} isShown={showComments} comments={commentList} onClose={handleToggleComments} />
        </>
    );
};

export default ProductService;
