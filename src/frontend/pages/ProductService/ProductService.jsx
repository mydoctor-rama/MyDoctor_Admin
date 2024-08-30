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

const ProductService = () => {

    let { id } = useParams()
    let [products, setProducts] = useState(null)
    const [loadingStores, setLoadingStores] = useState(true);
    const [error, setError] = useState(null);
    const [store, setStore] = useState()
    const [showComments, setShowComments] = useState(false)

    const cmts = [
        {
            "name": "John Doe",
            "date": "30 Aug 2024",
            "rating": Math.floor(Math.random() * 6),
            "text": "Fantastic store! The product quality is top-notch, and the staff is incredibly friendly and helpful. I highly recommend shopping here."
        },
        {
            "name": "John Doe",
            "date": "30 Aug 2024",
            "rating": Math.floor(Math.random() * 6),
            "text": "Fantastic store! The product quality is top-notch, and the staff is incredibly friendly and helpful. I highly recommend shopping here."
        },
        {
            "name": "John Doe",
            "date": "30 Aug 2024",
            "rating": Math.floor(Math.random() * 6),
            "text": "Fantastic store! The product quality is top-notch, and the staff is incredibly friendly and helpful. I highly recommend shopping here."
        },
        {
            "name": "John Doe",
            "date": "30 Aug 2024",
            "rating": Math.floor(Math.random() * 6),
            "text": "Fantastic store! The product quality is top-notch, and the staff is incredibly friendly and helpful. I highly recommend shopping here."
        }
    ]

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
                setStore(store)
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
                    <FaArrowLeft onClick={() => goBack()} className='icons' />
                    <div className="title">
                        <h3>Product/Service ({products ? products.length : 0})</h3>
                        <p> <FaEye /> 40,000 views </p>
                    </div>
                    <div className="action">
                        <IoSearch className='icons' />
                        <CiShare2 className='icons' />
                    </div>
                </div>

                <div className="body-product-service">
                    <div className="notification-admin">
                        <p>Any text from Admin</p>
                        <RxCross1 className='cross-icon' />
                    </div>
                    <div className="store-title">
                        <img src={image} alt="" />
                        <h3>{store.name}</h3>
                    </div>
                    <div className="product-types-btn">
                        <button className='btn-on'>All</button>
                        <button className='btn-off'>Food1</button>
                        <button className='btn-off'>Food2</button>
                    </div>
                </div>
                <div className="product-service-lists">
                    <div className="review"  onClick={() => setShowComments(!showComments)}>
                        <div className="text">Your Feedback Matters</div>
                        <div className="stars" >
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                        </div>
                        <div className="store-rating">
                            <span className="rating-score">4.9 <FaStar /></span>
                            <span className="rating-comments">6 Comments</span>
                        </div>
                    </div>


                    {
                        products && products.length > 0 ? products.map((item, index) => (
                            <ProductCard product={item} />
                        )) : null
                    }
                </div>


                {/*modify product-service-lists for desktop screen layout*/}
                <div className="product-service-lists-desktop-screen">
                    <div className="cards-container">
                        {
                            products && products.length > 0 ? products.map((item, index) => (
                                <ProductCard product={item} />
                            )) : null
                        }
                    </div>
                    <div className="review" style={{ position: 'sticky' }} key={4}>
                        <div className="text">Your Feedback Matters</div>
                        <div className="stars">
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                            <FaStar className='star-icon' />
                        </div>
                        <div className="store-rating">
                            <span className="rating-score">4.9 <FaStar /></span>
                            <span className="rating-comments">6 Comments</span>
                        </div>
                    </div>

                </div>
            </div>
            <Comments isShown={showComments} comments={cmts}/>
        </>
    );
};

export default ProductService;
