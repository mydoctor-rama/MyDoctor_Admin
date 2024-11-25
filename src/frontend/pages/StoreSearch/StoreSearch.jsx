import React, { useState, useEffect, useRef } from 'react';
import './StoreSearch.css';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import search_icon from '../../components/Assets/Images/red_search.png';
import { useNavigate } from 'react-router-dom';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import StoreViewCard from '../../components/StoreViewCard/StoreViewCard.jsx';
const user = JSON.parse(localStorage.getItem('user'));

const StoreSearch = () => {
    const [searchTerm, setSearchTerm] = useState(''); // State for search term
    const [loading, setLoading] = useState(false); // State for loading indicator
    const [storeList, setStoresList] = useState([]);
    const searchInputRef = useRef(null); // Ref for search input

    // Focus the input when the component mounts
    useEffect(() => {
        if (searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, []);

    // Function to handle search button click
    const handleSearch = async () => {
        if (searchTerm.trim()) {
            setLoading(true); // Set loading to true when search starts
            try {
                const response = await fetch(`${config.backEndBaseUrl}api/store/search/keywords?q=${encodeURIComponent(searchTerm)}`, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    method: 'GET',
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                console.log(data);
                setStoresList(data.data);
            } catch (error) {
                console.error('Error:', error);
                toast.error('An error occurred while searching. Please try again later.', {
                    position: 'top-center',
                });
            } finally {
                setLoading(false); // Set loading to false when search completes
                if (searchInputRef.current) {
                    searchInputRef.current.focus(); // Refocus the input
                }
            }
        } else {
            toast.error('Please enter a search term.', {
                position: 'top-center',
            });
        }
    };

    return (
        <>
            <ToastContainer />
            <MobileHeader title="Search Stores" />
            <div className="search">
                <div id="myHeader" className="search-bar">
                    <input
                        type="text"
                        placeholder="Search here.."
                        value={searchTerm}
                        ref={searchInputRef} // Assign ref to input
                        onChange={(e) => setSearchTerm(e.target.value)} // Update search term on input change
                    />
                    <img src={search_icon} alt="search_icon" onClick={handleSearch} />
                </div>
                {loading ? (
                    <div className="text-center mt-3">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : storeList.length === 0 ? (
                    ''
                ) : (
                    <>
                        <div className="sub-category">
                            {storeList.map((store, i) => (
                                <StoreViewCard store={store} key={i} />
                            ))}
                        </div>
                        {/* Modify sub-category for desktop screen layout */}
                        <div className="sub-category-desktop-only">
                            <div className="card1-container">
                                {storeList.map((store, i) => (
                                    <StoreViewCard store={store} key={i} />
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

export default StoreSearch;
