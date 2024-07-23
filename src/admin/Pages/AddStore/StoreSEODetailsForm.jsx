import React, { useEffect, useRef, useState } from 'react';
import './AddStore.css';
import useOutsideClickListener from '../../customhook/useOutsideClickListener';
import { config } from '../../../config';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiOutlineClose } from "react-icons/ai";


function StoreSEODetailsForm() {
    const StoreMenuRef = useRef(null);

    const [searchStore, setSearchStore] = useState('');
    const [storeName, setStoreName] = useState('');
    const [storeList, setStoreList] = useState([]);
    const [selectedStore, setSelectedStore] = useState('')
    const [isOpenStoreList, setIsOpenStoreList] = useState(false);

    const [metaTitle, setMetaTitle] = useState('');
    const [metaDescription, setMetaDescription] = useState('');

    const [keywordInput, setKeywordInput] = useState('');
    const [keywords, setKeywords] = useState([]);


    // Store list sec.
    const handleFilteredStoreList = (storeId, storeName) => {
        setStoreName(storeName)
        setSelectedStore(storeId)
        setIsOpenStoreList(false);
    };
    const filteredStoreList = storeList.length > 0 ? storeList.filter(item =>
        item.name.toLowerCase().includes(searchStore.toLowerCase())
    ) : []

    useEffect(() => {
        const fetchStore = async () => {

            try {
                const response = await fetch(`${config.backEndBaseUrl}api/store`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                setStoreList(result.data);

            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };

        fetchStore(1);
    }, [])
    // ____

    // Meta Keyword sec.
    const getKeywords = async () => {

        try {
            const response = await fetch(`${config.backEndBaseUrl}api/`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setKeywords(result.data);

        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    }
    useEffect(() => {
        getKeywords()
    }, []);

    const addKeyword = async () => {
        try {
            let jsonData = {
                keyword: keywordInput,
            }
            let keywordExists = keywords.some(item => item.keyword === keywordInput);
            if (keywordInput == '') {
                toast.error('Please Add Keyword', {
                    position: 'top-center',
                });
            } else if (keywordExists) {
                toast.error('Key Word Already Exists', {
                    position: 'top-center',
                });
            } else {
                // Send the request
                const response = await fetch(`${config.backEndBaseUrl}api/`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(jsonData),
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                if (!result.status) {
                    toast.error(result.errors[0].msg, {
                        position: 'top-center',
                    });
                } else {
                    toast.success(result.message, {
                        position: 'top-center',
                    });
                    setKeywordInput('');
                    getKeywords()
                }
            }

        } catch (error) {
            console.error('Error adding data:', error);
        }
    };

    const removeKeyword = async (uid) => {

        try {
            const response = await fetch(`${config.backEndBaseUrl}api/`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (result.status) {
                toast.success(result.message, {
                    position: 'top-center',
                });
            }
            getKeywords()

        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };
    // ___

    // Form Submit sec.
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            let jsonData = {
                metaTitle: metaTitle,
                metaDescription: metaDescription,
                keywordInput: keywordInput
            }

            if (selectedStore == '') {
                toast.error('Please select a store', {
                    position: 'top-center',
                });
            } else {
                // Send the request
                const response = await fetch(`${config.backEndBaseUrl}api/store/`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(jsonData),
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                if (!result.status) {
                    toast.error(result.errors[0].msg, {
                        position: 'top-center',
                    });
                } else {
                    toast.success(result.message, {
                        position: 'top-center',
                    });
                    resetForm();
                   
                }
            }

        } catch (error) {
            console.error('Error adding data:', error);
        }
    };
    // ____

    const resetForm = () => {
        setSelectedStore('');
        setStoreName('');
        setMetaTitle('');
        setMetaDescription('');

    };

    // custom hook
    useOutsideClickListener(StoreMenuRef, () => {
        setIsOpenStoreList(false);
    });


    return (
        <>
            <div class="wg-box wg-box-container">
                <form class="form-new-product form-style-1" onSubmit={handleSubmit}>
                    <ToastContainer />
                    <fieldset className="name">
                        <div className="body-title">Choose Store: <span className="tf-color-1">*</span></div>
                        <div className="custom-select-container" ref={StoreMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenStoreList(!isOpenStoreList)}>
                                <span>{storeName == '' ? 'Select Store ⮟' : storeName}</span>
                            </div>
                            {isOpenStoreList && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder='search...' value={searchStore} onChange={(e) => setSearchStore(e.target.value)} className="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredStoreList.map((item) => (
                                            <li key={item.uid} onClick={() => handleFilteredStoreList(item.uid, item.name)} className="custom-dropdown-item">
                                                <span>{item.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Meta Title:</div>
                        <input className="flex-grow" type="text" placeholder="Meta title" value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} />
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Meta Description:</div>
                        <textarea className="flex-grow" type="text" placeholder="Meta descriptions" value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} />
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Meta Keywords:</div>
                        <div className="custom-select-container">
                            <div className="keyword-input-container">
                                <input type="text" placeholder="Enter keyword" value={keywordInput} onChange={(e) => setKeywordInput(e.target.value)} />
                                <button type="button" className="add-more-btn" onClick={addKeyword}> Add Keyword</button>
                            </div>
                            <div className="selected_categories">
                                {keywords.map((keyword, index) => (
                                    <div key={index} className='selectedCats'>
                                        <span>{keyword.keyword}</span>
                                        <AiOutlineClose className='icon' onClick={() => removeKeyword(keyword.uid)} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </fieldset>

                    <div className="bot">
                        <button className="tf-button w208 mx-auto" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default StoreSEODetailsForm